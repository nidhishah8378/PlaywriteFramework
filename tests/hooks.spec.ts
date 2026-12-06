import {test,expect} from "@playwright/test";
test.describe("Group1",async()=>
{
    test("Test1",async({page})=>{
        console.log("This is test1");
    })
    test("|Test2",async({page})=>{
        console.log("This is test2");
    })
})
test.describe("Group2",async()=>
{
    test("Test3",async({page})=>{
        console.log("This is test3");
    })
    test("|Test4",async({page})=>{
        console.log("This is test4");
    })
})
test.describe("E-Commerce",async()=>
{
    test.describe("Login To App",async()=>
    {
        test("Valid Login Scenario",async({page})=>{
            console.log("Valid Login");
        })
        test("InValid Login Scenario",async({page})=>{
            console.log("InValid Login");
        })
    })
    test.describe("cart",async()=>
    {
        test("Add Items to Cart",async({page})=>{
            console.log("Add Items");
        })
        test("Remove Items to Cart",async({page})=>{
            console.log("Remove Items");
        })
    })
})

test.describe.serial("cart",async()=>
    {
        test("Add Items to Cart",async({page})=>{
            console.log("Add Items");
        })
        test("Remove Items to Cart",async({page})=>{
            console.log("Remove Items");
        })
    })

