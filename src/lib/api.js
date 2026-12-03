/** Panggil endpoint /api dengan JSON. Melempar ralat dengan mesej mesra pengguna. */
export async function postJSON(path, data, { token } = {}) {
  let res;
  try {
    res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(data)
    });
  } catch {
    const err = new Error('Tidak dapat menghubungi server. Semak sambungan internet anda.');
    err.code = 'NETWORK';
    throw err;
  }
  let json = {};
  try {
    json = await res.json();
  } catch {
    // Endpoint tiada (cth. hos statik tanpa /api)
  }
  if (!res.ok) {
    const err = new Error(json.error || 'Ralat tidak dijangka. Sila cuba lagi.');
    err.status = res.status;
    // Hos statik (cth. GitHub Pages) membalas 404/405 tanpa JSON untuk /api
    err.code = json.code || (!json.error && [404, 405, 501].includes(res.status) ? 'API_MISSING' : undefined);
    err.fields = json.fields;
    throw err;
  }
  return json;
}
