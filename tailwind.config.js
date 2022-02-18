const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.js',
    ],

    theme: {
        extend: {
            screens: {
                'xl': '1366px',
                // => @media (min-width: 1280px) { ... }

                '2xl': '1800px',
                // => @media (min-width: 1536px) { ... }
                '3xl': '2400px',
            },

            colors: {
                transparent: 'transparent',
                current: 'currentColor',
                'white': '#ffffff',
                'purple': '#3f3cbb',
                'midnight': '#121063',
                'metal': '#565584',
                'tahiti': '#3ab7bf',
                'silver': '#ecebff',
                'bubble-gum': '#ff77e9',
                'bermuda': '#78dcca',
                //
                'pink': '#F72585',
                'darkpink': '#B5179E',
                'darkpurple': '#480CA8',
                'blue': '#4361EE',
                'newwhite': '#DEDDE2',
                'main': '#331083',
                "servicespurple": '#560BAD',
                "serviceswhite": '#f8f8f8',
                "serviceslightpurple": '#7209B7'

            },
            height: theme => ({
                "screen/2": "50vh",
                "header": "10vh",
                "screen-hero": "80vh",
                "screen/3": "calc(100vh / 3)",
                "screen/4": "calc(100vh / 4)",
                "screen/5": "calc(100vh / 5)",
            }),
            padding: theme => ({
                "header": "10vh",
            })

        },

    },

    plugins: [require('@tailwindcss/forms')],
};
