/*
 * Cliente mínimo de la API de GitHub para el panel.
 * Lee archivos del repositorio y publica todos los cambios en un solo commit.
 */

export const REPO = { owner: "aolivera0", name: "web-dibujos", branch: "main" };

/* En localhost, ?api=mock apunta a un servidor de pruebas en el mismo origen. */
function apiBase() {
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  if (local && new URLSearchParams(location.search).get("api") === "mock") return `${location.origin}/__mock_api`;
  return "https://api.github.com";
}

export class GitHubError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export class GitHub {
  constructor(token) {
    this.token = token;
    this.base = apiBase();
    this.repoPath = `/repos/${REPO.owner}/${REPO.name}`;
  }

  async request(method, path, body) {
    let res;
    try {
      res = await fetch(this.base + path, {
        method,
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${this.token}`,
          "X-GitHub-Api-Version": "2022-11-28",
          ...(body ? { "Content-Type": "application/json" } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        cache: "no-store",
      });
    } catch {
      throw new GitHubError("No hay conexión con GitHub. Revisa tu internet e inténtalo otra vez.", 0);
    }
    if (res.status === 204) return null;
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new GitHubError(data.message || `GitHub respondió ${res.status}.`, res.status);
    return data;
  }

  /* Comprueba que el token sirve y puede escribir en el repositorio. */
  async checkAccess() {
    try {
      const repo = await this.request("GET", this.repoPath);
      if (repo.permissions && !repo.permissions.push) {
        throw new GitHubError("El token puede leer el repositorio pero no escribir en él. Dale permiso «Contents: Read and write».", 403);
      }
      return repo;
    } catch (err) {
      if (err.status === 401) throw new GitHubError("GitHub no reconoce ese token. Revisa que esté completo y no haya caducado.", 401);
      if (err.status === 404) throw new GitHubError(`El token no tiene acceso a ${REPO.owner}/${REPO.name}. Al crearlo, elige ese repositorio.`, 404);
      throw err;
    }
  }

  async headSha() {
    const ref = await this.request("GET", `${this.repoPath}/git/ref/heads/${REPO.branch}`);
    return ref.object.sha;
  }

  async readText(path, ref) {
    const file = await this.request("GET", `${this.repoPath}/contents/${path}?ref=${ref}`);
    const bytes = Uint8Array.from(atob(file.content.replace(/\n/g, "")), (c) => c.charCodeAt(0));
    return { text: new TextDecoder().decode(bytes), sha: file.sha };
  }

  async listPaths(commitSha, prefix) {
    const commit = await this.request("GET", `${this.repoPath}/git/commits/${commitSha}`);
    const tree = await this.request("GET", `${this.repoPath}/git/trees/${commit.tree.sha}?recursive=1`);
    return { treeSha: commit.tree.sha, paths: new Set(tree.tree.filter((e) => e.type === "blob" && e.path.startsWith(prefix)).map((e) => e.path)) };
  }

  /*
   * Publica en un commit: texts {ruta: texto}, blobs {ruta: Blob}, deletes [ruta].
   * Si alguien cambió la rama mientras tanto, GitHub rechaza el avance y no se pierde nada.
   */
  async commit({ parentSha, baseTreeSha, texts, blobs, deletes, message, onProgress }) {
    const entries = [];
    const blobPaths = Object.keys(blobs);
    let done = 0;
    for (const path of blobPaths) {
      onProgress?.(`Subiendo imágenes (${++done} de ${blobPaths.length})…`);
      const created = await this.request("POST", `${this.repoPath}/git/blobs`, { content: await toBase64(blobs[path]), encoding: "base64" });
      entries.push({ path, mode: "100644", type: "blob", sha: created.sha });
    }
    for (const [path, content] of Object.entries(texts)) entries.push({ path, mode: "100644", type: "blob", content });
    for (const path of deletes) entries.push({ path, mode: "100644", type: "blob", sha: null });

    onProgress?.("Guardando los cambios…");
    const tree = await this.request("POST", `${this.repoPath}/git/trees`, { base_tree: baseTreeSha, tree: entries });
    const commit = await this.request("POST", `${this.repoPath}/git/commits`, { message, tree: tree.sha, parents: [parentSha] });
    try {
      await this.request("PATCH", `${this.repoPath}/git/refs/heads/${REPO.branch}`, { sha: commit.sha, force: false });
    } catch (err) {
      if (err.status === 422 || err.status === 409) {
        throw new GitHubError("La web cambió en GitHub mientras editabas. Recarga el panel para ver la versión nueva; tus cambios de esta sesión no se publicaron.", 409);
      }
      throw err;
    }
    return commit;
  }
}

function toBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
