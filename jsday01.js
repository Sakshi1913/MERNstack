const accountId = 123456
// only one way to declare contant is to use "const" keyword.
let accountEmail = "sakshi@google.com"
/*
prefer not to use var
because of issues in block scope and functional scope.
*/
var accountPassword = "54321sakshi"
accountCity = "Bangalore" // this method is allowed but choose not to use it.
let accountState; // declaration without assignment.
//  accountId = 2  not allowed
accountEmail = "sj@sj.com"
accountPassword = "newpassword"
accountCity = "New York"

console.log(accountId);
console.table([accountId, accountEmail, accountPassword, accountCity, accountState]); 