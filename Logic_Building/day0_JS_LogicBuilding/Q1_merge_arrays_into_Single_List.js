/* Merge two arrays of data fetched from separate APIs into a single list. */

const names = ["John", "Jane", "Jeo","Smith"]
const lastName = ["Deo", "Smith", "Johnson", "Williams"];

const fullName = [ ...names, ...lastName]

console.log(fullName);
