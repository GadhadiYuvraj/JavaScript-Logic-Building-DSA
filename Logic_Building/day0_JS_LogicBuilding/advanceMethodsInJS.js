// /* FOREACH*/

// const names = ["Yuvraj", "Navjot", "Roop", "Tilak", "Sugli"];

// names.forEach((value) => {
// 	// console.log(value);

// 	if (value === "Roop") {
// 	} else {
// 		console.log(value);
// 	}
// });

// /* MAP()*/

// const names = ["Yuvraj", "Navjot", "Roop", "Tilak", "Sugli"]; // map creates blank array but contains elements numbers remain same

// let newArr = names.map((value) => {
// 	return value + " ji";
// });

// console.log(newArr);

/* FILTER()*/

// const names = ["Yuvraj", "Navjot", "Roop", "Tilak", "Sugli"]; //filter() creates a NEW array containing only the elements that pass a condition.

// const names = [
// 	"Yuvraj",
// 	"Navjot",
// 	"Roop",
// 	"Tilak",
// 	"Sugli",
// 	"Rahul",
// 	"Priya",
// 	"Aman",
// 	"Sneha",
// 	"Karan",
// 	"Ritika",
// 	"Arjun",
// 	"Neha",
// 	"Vishal",
// 	"Pooja",
// 	"Aruhi",
// 	"Santosi",
// 	"Rohan",
// 	"Anjali",
//     "Akash",
// 	"Deepak",
// 	"Simran",
// 	"Harsh",
// ];

// let newArr = names.filter((value) => {
// 	// if (value.startsWith("A")) {
// 	// 	return true;
// 	// }
// 	return value.startsWith("A");
// });

// console.log(newArr);

/* Destructuring */

// const user = {
// 	id: 1,
// 	firstName: "John",
// 	lastName: "Doe",
// 	email: "john.doe@example.com",
// 	age: 30,
// 	address: {
// 		street: "123 Main St",
// 		city: "Anytown",
// 		state: "CA",
// 		zipCode: "12345",
// 	},
// 	phoneNumbers: [
// 		{
// 			type: "home",
// 			number: "555-1234",
// 		},
// 		{
// 			type: "work",
// 			number: "555-5678",
// 		},
// 	],
// 	isActive: true,
// 	roles: ["user", "admin"],
// 	preferences: {
// 		theme: "dark",
// 		notifications: {
// 			email: true,
// 			sms: false,
// 		},
// 	},
// 	lastLogin: new Date("2023-05-01T10:30:00Z"),
// };

// // let { zipCode : pinCode } = user.address;
// // console.log(pinCode);

// let [first, second] = user.roles;

// console.log(first, second);

/* Spread & rest */

const names = ["Yuvraj", "Navjot", "Roop", "Tilak", "Sugli"];

// const copyNames = [...names]; // this is a spread operator

// console.log(copyNames.pop())
// console.log(copyNames);
// console.log(names);

// const smallObj = {
//     name: "Yuga",
//     age: 30,
//     city: "New York"
// };

// const newObj = {...smallObj} // this is a spread operator  in obj

// console.log(newObj);

let abc = (a, b, c, ...rest) => {
	console.log(a, b, c, rest);
};

abc(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12);
