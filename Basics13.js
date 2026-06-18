// Scope Chain
let a=10
function outerDisplay(){
    let b=20;
    function innerDisplay(){
        let c=30;
        console.log("inner scope variable"+c)
        console.log("outer scope variable"+b)
        console.log("global scope variable"+a)
    }
    innerDisplay()
}
outerDisplay()
// let scopechain=new ScopeChainDemo();
// scopechain.innerDisplay()