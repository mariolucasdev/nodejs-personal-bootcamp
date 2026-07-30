const projectName: string ="Node Backend Bootcamp"
const lesson: number =1
const role: string ="Backend Developer"
    
console.log(`
    ================================
    🚀 ${projectName}
    📚 Aula ${lesson}
    👨‍💻${role}
    ================================ 
`)

// Exercise 01

import 'dotenv/config'

function showProjectInfo(): void {
    console.log(process.env.APP_NAME)
    console.log(process.env.PORT)
}

showProjectInfo()