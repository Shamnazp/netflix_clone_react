import bannerbg from '../assets/bannerbg.jpg'

const Nav = () => {
    return (
        <>
            <div className="relative px-0 bg-black text-white z-10 h-screen">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
                    style={{ backgroundImage: `url(${bannerbg})` }}
                ></div>
                <div className="relative z-10">
                    <div className="flex justify-between items-center px-8 pt-5">
                        <div className="text-4xl font-bold text-red-600">
                            NETFLIX
                        </div>
                        <div className="flex">
                            <div>
                                <select className="pr-20 border p-1 mr-2 border-gray-500 text-black">
                                    <option value="English">English</option>
                                    <option value="Arabic">Arabic</option>
                                </select>
                            </div>
                            <button className="bg-red-600 px-5 py-1 rounded">
                                Sign In
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-center h-screen text-center">
                        <div className="text-6xl font-bold w-[28rem]">
                            Unlimited films series and more
                        </div>
                        <div className="py-5 font-bold">
                            Starts at NOK 99. Cancel at any time.
                        </div>
                        <p>
                            Ready to watch? Enter your email to create or restart your membership.
                        </p>
                        <div className="py-5">
                            <input
                                className="border p-2 border-gray-500 pr-30 mr-5"
                                type="text"
                                placeholder="Email address"
                            />
                            <button className="bg-red-600 p-2 px-5 rounded">Get Started</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Nav
