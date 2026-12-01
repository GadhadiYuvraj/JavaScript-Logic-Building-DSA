// Mapping over an array of user data to create a list of user cards.

const users = [
	{ name: "YUGA", age: 23 },
	{ name: "RIGA", age: 24 },
	{ name: "ROPA", age: 25 },
];

let newArr = users.map((user) => {
	return `<div>
     <h3> ${user.name} </h3>
     <h5> ${user.age}</h5>
     </div>`;
});

console.log(newArr);
