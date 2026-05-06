interface User {
  type: "user";
  name: string;
  age: number;
  occupation: string;
}

interface Admin {
  type: "admin";
  name: string;
  age: number;
  role: string;
}

type Person = User | Admin;

type PersonType = "user" | "admin";

type UserCriteria = Omit<User, "type">;
type AdminCriteria = Omit<Admin, "type">;

export function filterPersons(
  persons: Person[],
  personType: "user",
  criteria: Partial<UserCriteria>,
): User[];
export function filterPersons(
  persons: Person[],
  personType: "admin",
  criteria: Partial<AdminCriteria>,
): Admin[];
export function filterPersons(
  persons: Person[],
  personType: PersonType,
  criteria: Partial<Omit<Person, "type">>,
): Person[] {
  return persons.filter((person) => {
    if (person.type !== personType) {
      return false;
    }

    const criteriaEntries = Object.entries(criteria);

    return criteriaEntries.every(([key, value]) => {
      return (person as unknown as Record<string, unknown>)[key] === value;
    });
  });
}
