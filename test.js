export function filterPersons(persons, personType, criteria) {
    return persons.filter((person) => {
        if (person.type !== personType) {
            return false;
        }
        const criteriaEntries = Object.entries(criteria);
        return criteriaEntries.every(([key, value]) => {
            return person[key] === value;
        });
    });
}
// Test data
const users = [
    { type: "user", name: "Alice", age: 30, occupation: "Engineer" },
    { type: "user", name: "Bob", age: 25, occupation: "Designer" },
    { type: "user", name: "Charlie", age: 30, occupation: "Manager" },
];
const admins = [
    { type: "admin", name: "David", age: 40, role: "Superadmin" },
    { type: "admin", name: "Eve", age: 35, role: "Moderator" },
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
