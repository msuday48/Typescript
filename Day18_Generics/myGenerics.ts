// ✅ Generic Arrays
const score: Array<number> = [];
const names: Array<string> = [];

// ✅ Problem with union (NOT true generic)
function identityOne(val: boolean | number): boolean | number {
    return val; 
    // ❌ returns union, loses exact type
}

// ✅ any (BAD practice)
function identityTwo(val: any): any {
    return val; 
    // ❌ no type safety
}

// ✅ GENERIC FUNCTION (BEST PRACTICE)
function identityThree<Type>(val: Type): Type {
    return val; 
    // ✅ returns SAME type as input
}

// Usage
identityThree(true);        // Type = boolean
identityThree(10);          // Type = number

// ✅ GENERIC INTERFACE (CORRECT WAY)
interface IdentityFour<T> {
    (val: T): T;   // function signature
}

// Using the interface
const myIdentity: IdentityFour<number> = (val) => {
    return val;
};

// ✅ REAL-WORLD OBJECT TYPE
interface Bottle {
    brand: string;
    type: number;
}

// Generic usage with object
identityThree<Bottle>({
    brand: "coke",
    type: 1
});