if (true){
    console.log(color)
    let color = "Blue"
}

// Uncaught ReferenceError: can't access lexical declaration 'color' before initialization

// Why
// color is accessed before its let declaration.