const users = [
	{ id: 1, name: "Ava", age: 24 },
	{ id: 2, name: "Liam", age: 29 },
	{ id: 3, name: "Mia", age: 21 },
	{ id: 4, name: "Noah", age: 32 },
	{ id: 5, name: "Emma", age: 27 },
	{ id: 6, name: "Oliver", age: 35 },
];

let newArr = users.filter((user) => {
	return user.id !== 2;
});

console.log(newArr);
