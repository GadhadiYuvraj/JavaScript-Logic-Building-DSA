// Grouping an array  of objects by a specificproperty (e.g, grouping users by role).

const users = [
	{ name: "YUGA", age: 23, role: "admin" },
	{ name: "RIGA", age: 24, role: "admin" },
	{ name: "ROPA", age: 25, role: "user" },
	{ name: "TOPA", age: 28, role: "user" },
	{ name: "DOPA", age: 27, role: "user" },
];

let obj = {};

users.forEach((user) => {
    if(obj[user.role]){
        obj[user.role].push(user)
    }else{
        obj[user.role] = [];
        obj[user.role].push(user)

    }
})
console.log(obj);
