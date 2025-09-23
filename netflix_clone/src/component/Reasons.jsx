import { LuMonitorPlay } from "react-icons/lu";
import { IoMdDownload } from "react-icons/io";
import { GiWatchtower } from "react-icons/gi";
import { RiStarSmileFill } from "react-icons/ri";


function Reasons() {
    const reasons = [
        {
            "title": "Enjoy on your TV",
            "detail": "watch on TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
            "icons": <LuMonitorPlay />
        },
        {
            "title": "Download your shows to watch offline",
            "detail": "Save your favourites easily and always have something to watch.",
            "icons": <IoMdDownload />
        },
        {
            "title": "Watch everywhere",
            "detail": "Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.",
            "icons": <GiWatchtower />
        },
        {
            "title": "Create profiles for kids",
            "detail": "Send kids on adventures with their favourite characters in a space made just for them — free with your membership.",
            "icons": <RiStarSmileFill />
        },
    ]
    return (
        <div className=' ml-40 pt-10 mr-40'>
            <div className='font-bold text-2xl mb-5' >
                More reasons to join
            </div>

            <div className='flex gap-10 '>
                {reasons.map((reason, index) => (
                    <div key={index} className="h-[260px] w-[360px] p-10 bg-gradient-to-b from-violet-950 to-gray-900 rounded-2xl relative flex flex-col">
                        {/* Title */}
                        <h2 className='font-bold text-2xl'>{reason.title}</h2>

                        {/* Detail under the title */}
                        <p className='mt-2 text-gray-400'>{reason.detail}</p>

                        {/* Icon at bottom-right */}
                        <div className="text-4xl absolute bottom-5 right-5 opacity-60">
                            {reason.icons}
                        </div>
                    </div>
                ))}
            </div>
        </div>

    )
}
export default Reasons
