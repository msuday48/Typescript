//In Typescript , utility Types are built-in types that help transform or manuplation other types in convenient way.

// Base Type
// 👉 This is the main structure of a User in our system
type User = {
  id: number;        // unique identifier
  name: string;      // user's name
  email: string;     // user's email
  isAdmin: boolean;  // whether user is admin or not
};

// -----------------------------
// 1. CREATE USER (Pick)
// -----------------------------
// Pick means : “Take only selected properties from a type”
// 👉 THEORY:
// Pick<T, K> means:
// "From type T, pick ONLY the properties K"
//<T, K> are just generic type parameter names.
//You can use any valid identifier, not only T and K.
// Here we are saying:
// From User, take only "name" and "email"
//
// So CreateUser becomes:
// { name: string; email: string }
type CreateUser = Pick<User, "name" | "email">;

// 👉 This function creates a full User
// but only requires name + email as input
function createUser(user: CreateUser): User {
  return {
    id: Math.floor(Math.random() * 1000), // auto-generate id
    isAdmin: false,                       // default value
    ...user,                              // add name & email from input
  };
}

// -----------------------------
// 2. UPDATE USER (Partial)
// -----------------------------

// 👉 THEORY:
// Partial<T> means:
// "Make ALL properties optional"
//
// So Partial<User> becomes:
// {
//   id?: number;
//   name?: string;
//   email?: string;
//   isAdmin?: boolean;
// }
//
// Useful when updating because we may update only ONE field

type UpdateUser = Partial<User>;

// 👉 This function allows updating any field
function updateUser(userId: number, updates: UpdateUser) {
  console.log(`Updating user ${userId} with`, updates);

  // Example:
   updateUser(1, { name: "New Name" })
   updateUser(1, { email: "new@mail.com" })
}

// -----------------------------
// 3. PUBLIC USER (Omit)
// -----------------------------

// 👉 THEORY:
// Omit<T, K> means:
// "Take all properties from T EXCEPT K"
//
// Here we remove "isAdmin"
//
// So PublicUser becomes:
// {
//   id: number;
//   name: string;
//   email: string;
// }
//
// Useful for hiding sensitive data
type PublicUser = Omit<User, "isAdmin">;

// 👉 This function removes isAdmin before returning user
function getPublicUser(user: User): PublicUser {
  const { isAdmin, ...rest } = user;

  // 👉 destructuring removes isAdmin
  // rest contains everything except isAdmin
  return rest;
}


// -----------------------------
// 4. USER STORAGE (Record)
// -----------------------------

// 👉 THEORY:
// Record<K, T> means:
// "Create an object where keys are K and values are T"
//
// Record<string, User> becomes:
// {
//   [key: string]: User;
// }
//
// This is like a dictionary (key-value storage)
type UserStore = Record<string, User>;

// 👉 users object will store users like:
// {
//   "101": { id: 101, name: "...", ... }
// }
const users: UserStore = {};


// -----------------------------
// USING EVERYTHING TOGETHER
// -----------------------------

// 👉 Create user using Pick
const newUser = createUser({
  name: "Rahul",
  email: "rahul@mail.com",
});

// 👉 Store user using Record
// key = user.id, value = full user object
users[newUser.id] = newUser;

// 👉 Update user using Partial
// only updating "name", not entire object
updateUser(newUser.id, { name: "Rahul Kumar" });

// 👉 Convert to public user using Omit
// removes isAdmin before exposing data
const publicUser = getPublicUser(newUser);


// 👉 Final output
console.log("Stored Users:", users);
console.log("Public User:", publicUser);