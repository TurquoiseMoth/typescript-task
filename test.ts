// Inline copy of filterPersons for testing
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

// Test data
const users = [
  { type: "user" as const, name: "Alice", age: 30, occupation: "Engineer" },
  { type: "user" as const, name: "Bob", age: 25, occupation: "Designer" },
  { type: "user" as const, name: "Charlie", age: 30, occupation: "Manager" },
];

const admins = [
  { type: "admin" as const, name: "David", age: 40, role: "Superadmin" },
  { type: "admin" as const, name: "Eve", age: 35, role: "Moderator" },
];

const persons = [...users, ...admins];

// Test 1: Filter users by age - should return User[]
const filteredUsers = filterPersons(persons, "user", { age: 30 });
console.log("Filtered Users (age 30):", filteredUsers);
// Expected: Alice and Charlie (both age 30)

// Test 2: Filter admins by role - should return Admin[]
const filteredAdmins = filterPersons(persons, "admin", { role: "Superadmin" });
console.log("Filtered Admins (role Superadmin):", filteredAdmins);
// Expected: David

// Test 3: Filter users by occupation
const engineers = filterPersons(persons, "user", { occupation: "Engineer" });
console.log("Filtered Users (occupation Engineer):", engineers);
// Expected: Alice

// Test 4: Filter admins by age
const admins35 = filterPersons(persons, "admin", { age: 35 });
console.log("Filtered Admins (age 35):", admins35);
// Expected: Eve

// Type checking tests (compile-time verification):
// The following would cause TypeScript errors if uncommented:

// Error: 'type' is not allowed in criteria
// filterPersons(persons, "user", { type: "user" });

// Error: 'role' doesn't exist on User
// filterPersons(persons, "user", { role: "Admin" });

// Error: 'occupation' doesn't exist on Admin
// filterPersons(persons, "admin", { occupation: "Engineer" });

console.log("\nAll tests completed!");
console.log("Check the filtered results above.");
