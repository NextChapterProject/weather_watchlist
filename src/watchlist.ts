export type City = {
  name: string;
};

export function addCity(list: City[], name: string): City[] {
  if (name.trim() === "") {
    throw new Error("City name is required");
  }

  if (list.some((city) => city.name.toLowerCase() === name.toLowerCase())) {
    throw new Error("City already exists");
  }

  return [...list, { name }];
}
