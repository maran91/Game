export default function ApplicationLogo(props) {
    return (
        <svg
            {...props}
            viewBox="0 0 316 316"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
        >
            {/* Outer Tactical Crest Rings */}
            <circle
                cx="158"
                cy="158"
                r="140"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                className="text-amber-600 dark:text-amber-500"
            />
            <circle
                cx="158"
                cy="158"
                r="128"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="8,4"
                className="text-amber-500 dark:text-amber-400"
            />

            {/* Globe Background Sphere */}
            <circle
                cx="158"
                cy="158"
                r="110"
                className="text-blue-900 dark:text-slate-900"
                fill="currentColor"
                opacity="0.35"
            />
            <circle
                cx="158"
                cy="158"
                r="110"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                className="text-indigo-600 dark:text-indigo-400"
            />

            {/* Globe Latitude and Longitude Grid Arcs */}
            <path
                d="M48 158h220"
                stroke="currentColor"
                strokeWidth="2"
                className="text-indigo-500 dark:text-indigo-400"
                opacity="0.5"
            />
            <path
                d="M158 48v220"
                stroke="currentColor"
                strokeWidth="2"
                className="text-indigo-500 dark:text-indigo-400"
                opacity="0.5"
            />
            <path
                d="M70 100c48 30 128 30 176 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-indigo-500 dark:text-indigo-400"
                opacity="0.4"
            />
            <path
                d="M70 216c48-30 128-30 176 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-indigo-500 dark:text-indigo-400"
                opacity="0.4"
            />
            <path
                d="M100 70c30 48 30 128 0 176"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-indigo-500 dark:text-indigo-400"
                opacity="0.4"
            />
            <path
                d="M216 70c-30 48-30 128 0 176"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-indigo-500 dark:text-indigo-400"
                opacity="0.4"
            />

            {/* Left Lightning Bolt (Pushed to the far left flank) */}
            <g transform="translate(85, 0)">
                <g transform="translate(158, 158) rotate(15) translate(-158, -158)">
                    <polygon
                        points="158,30 120,145 155,145 130,285 210,125 168,125 185,30"
                        fill="currentColor"
                        className="text-amber-400 dark:text-amber-300 drop-shadow filter"
                    />
                </g>
            </g>

            {/* Right Lightning Bolt (Pushed to the far right flank) */}
            <g transform="translate(-85, 0)">
                <g transform="translate(158, 158) rotate(-25) translate(-158, -158)">
                    <polygon
                        points="158,30 120,145 155,145 130,285 210,125 168,125 185,30"
                        fill="currentColor"
                        className="text-amber-500 dark:text-amber-400 drop-shadow filter"
                    />
                </g>
            </g>
        </svg>
    );
}
