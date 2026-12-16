const KEY = "myProjectData";

export function saveData(data, subKey) {
  localStorage.setItem(KEY + subKey, JSON.stringify(data));
}

export async function loadData(subKey, templateLoc) {
  const saved = localStorage.getItem(KEY + subKey);
  
  if (saved) {
    return JSON.parse(saved);
  }

  const response = await fetch(templateLoc);
  const data = await response.json();
  saveData(data, subKey);
  return data;
}