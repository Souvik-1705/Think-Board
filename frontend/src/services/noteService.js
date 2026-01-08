const API_URL = process.env.REACT_APP_API_URL;

export const fetchNotes = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const createNote = async (note) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note)
  });
  return res.json();
};

export const deleteNote = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
};
