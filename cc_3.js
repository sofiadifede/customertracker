//Customers
let customers = [
    {
    name: "Sofia DiFede", 
    email: "sofia.difede@gmail.com", 
    purchases: ["nail polish" , "lipgloss" , "mascara"]
    },
    {
    name: "Sydney Perry",
    email: "sydney.perry@gmail.com",
    purchases: ["foundation" , "concealer" , "bronzer"]
    },
    {
    name: "Giovanna Decs" ,
    email: "giovanna.decs@gmail.com",
    purchases: ["eyeshadow" , "lipstick" , "blush"]
    }
];

//Adding customer
customers.push({
    name: "Taylor Mensch" ,
    email: "taylor.mensch@gmail.com",
    purchases: ["nail polish" , "eyeliner" , "highlighter"] 
});

//Removing customer
customers.shift();

//Showing new array
console.log(customers);

//Update Email
customers[0].email = "sydneyperry2005@gmail.com";

//Add purchase
customers[0].purchases.push("mascara");

//Display all customers
console.log(customers);

//Loop
customers.forEach(customer => {
    console.log(
        "Name:" , customer.name,
        "Email:" , customer.email,
        "Total Purchases:" , customer.purchases.length
    )
})
