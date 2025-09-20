import trend1 from '../assets/trend1.jpg'

function Trends() {
    return (
        <div className='pt-10 pl-10'>
            <div className='font-bold text-2xl'>
                Trending now
            </div>

            <div className='pt-5 relative inline-block'>
                <img className="rounded-2xl" src={trend1} alt="" />
                {/* Number overlay */}
                <div className='absolute bottom-3 left-3 text-7xl font-bold text-white'>
                    1
                </div>
            </div>
        </div>
    )
}

export default Trends
