export default function Video() {
    return (
        <video
            loop
            muted
            autoPlay
            preload="metadata"
            playsInline
            className="w-full"
        >
            <source src="/hotel_intro" type="video/mp4" />

            Your browser does not support the video tag.
        </video>
    )
}