export const api = {
  get: async <T,>(url: string): Promise<T> => {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Network error");
    return res.json();
  },
  post: async <T,>(url: string, data: any): Promise<T> => {
    const res = await fetch(url, {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json"
      }
    });
    if (!res.ok) throw new Error("Network error");
    return res.json();
  },
  patch: async <T,>(url: string, data: any): Promise<T> => {
    const res = await fetch(url, {
      method: "PATCH",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json"
      }
    });
    if (!res.ok) throw new Error("Network error");
    return res.json();
  },
  delete: async <T,>(url: string): Promise<T> => {
    const res = await fetch(url, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Network error");
    // Handle empty response for delete
    const errText = await res.text();
    return errText ? JSON.parse(errText) : {} as T;
  }
};
