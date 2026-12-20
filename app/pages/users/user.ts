export interface User {
  gender: "male" | "female";
  name: { first: string; last: string };
  location: {
    street: { number: number; name: string };
    city: string;
    state: string;
    country: string;
    postcode: string | number;
  };
  email: string;
  login: { uuid: string };
  dob: { date: string; age: number };
  registered: { date: string };
  phone: string;
  cell: string;
  picture: { large: string };
}

export function fullName(user: User) {
  return `${user.name.first} ${user.name.last}`;
}

export function genderLabel(user: User) {
  return user.gender === "male" ? "Мужчина" : "Женщина";
}
