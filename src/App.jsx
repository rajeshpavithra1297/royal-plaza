import {Navbar} from './sections/Navbar'
import {Hero} from './sections/Hero'
import {About} from './sections/About'
import {UnitTypes} from './sections/UnitTypes'
import  {Location} from './sections/Location'
import {Contact} from './sections/Contact'


function App(){
return(
    <div className='min-h-screen overflow-hidden'>
        <main>
            <Navbar/>
            <Hero/>
            <About/>
            <UnitTypes/>
            <Location/>
          
            <Contact/>
        </main>
    </div>
)
}

export default App