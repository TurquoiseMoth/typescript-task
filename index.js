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
