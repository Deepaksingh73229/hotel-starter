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
            <source src="/intro.mp4" type="video/mp4" />

            Your browser does not support the video tag.
        </video>
    )
}