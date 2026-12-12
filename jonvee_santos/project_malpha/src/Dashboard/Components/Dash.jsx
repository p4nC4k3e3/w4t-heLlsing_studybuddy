function Name() {
        return(
            <>
            <h1 class="text-left text-3xl font-bold text-slate-900">
                Hi, I'm Jonvee Santos
            </h1>
            </> 
        )
}
function Aboutme() {
    return (
        <p class="text-left text-lg text-[oklch(60.9%_0.126_221.723)]">
            I'm a 3rd year BSIT student at Cavite State University - Cavite city campus, Cavite City. I have a strong passion for technology and programming, and I am constantly seeking opportunities to enhance my skills and knowledge in the field.
        </p>
    )
}
function Dashboard() {
        return(
            <>
            <Name />
            <Aboutme />
            </>
        )
}



export default Dashboard;