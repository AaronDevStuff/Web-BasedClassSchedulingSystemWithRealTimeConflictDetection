const KEY = "myProjectData";

export function saveData(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export async function loadData() {
  const saved = localStorage.getItem(KEY);
  
  if (saved) {
    return JSON.parse(saved);
  }

  const response = await fetch("/data/teacherData.json");
  const data = await response.json();
  saveData(data);
  return data;
}