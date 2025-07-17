

const salute=(name:string)=>{
    return `Hello ${name} how are you`
}

const main=()=>{
    const name:string="Man"
    const response=salute(name)
    console.log(response)
}
main()