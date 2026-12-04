import NavbarComp from '../components/NavbarComp'

const HeroSec = () => {
    return (
        <div className='min-h-screen border border-red-700 bg-primary-dark text-primary-light'>
            <div>
                <NavbarComp />
            </div>
            <h1 className="pt-24 text-center text-4xl font-bold tracking-wider md:text-6xl">
    HERO SECTION
</h1>
        </div>
    )
}

export default HeroSec