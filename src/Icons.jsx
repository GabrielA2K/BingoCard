function Icons(param) {
    if (param.icon == "close") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width={param.height||"1em"} height={param.height||"1em"} viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <path fill="currentColor" d="m12 9.879l5.303-5.303c.606-.548 1.522-.6 2.122 0s.548 1.515 0 2.121l-5.304 5.304l5.304 5.303c.548.606.6 1.521 0 2.121s-1.516.548-2.122 0L12 14.122l-5.303 5.303c-.607.549-1.522.6-2.122 0s-.548-1.515 0-2.121l5.304-5.303l-5.304-5.304c-.548-.606-.6-1.521 0-2.121s1.515-.548 2.122 0Z" />
            </svg>

        );
    }

    if (param.icon == "add") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width={param.height||"1em"} height={param.height||"1em"} viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <path fill="currentColor" d="M13.5 10.5H19c.204.009.331.023.523.094c1.531.568 1.191 2.829-.523 2.906h-5.5V19a1.5 1.5 0 0 1-.094.523c-.568 1.531-2.829 1.191-2.906-.523v-5.5H5a1.5 1.5 0 0 1-.523-.094C2.946 12.838 3.286 10.577 5 10.5h5.5V5c.009-.204.023-.331.094-.523c.568-1.531 2.829-1.191 2.906.523Z" />
            </svg>


        );
    }
    
    if (param.icon == "settings") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width={param.height||"1em"} height={param.height||"1em"} viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <g fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M3.956 10.583L3.033 9.07a1.5 1.5 0 0 1-.016-1.538l.618-1.062a1.5 1.5 0 0 1 1.327-.744l1.73.035a1.07 1.07 0 0 0 .651-.214Q8.023 5.05 8.8 4.7c.212-.094.392-.25.505-.452l.815-1.47a1.5 1.5 0 0 1 1.311-.771h1.263a1.5 1.5 0 0 1 1.31.772l.816 1.469c.113.203.293.358.505.452a8 8 0 0 1 1.457.847c.19.14.417.22.652.214l1.73-.035a1.5 1.5 0 0 1 1.326.744l.619 1.062a1.5 1.5 0 0 1-.017 1.538l-.923 1.512c-.12.197-.167.43-.146.66a8.3 8.3 0 0 1 0 1.529c-.021.23.025.463.146.66l.923 1.513a1.5 1.5 0 0 1 .016 1.537l-.618 1.062a1.5 1.5 0 0 1-1.327.745l-1.73-.036a1.07 1.07 0 0 0-.651.214a8 8 0 0 1-1.457.847c-.212.095-.392.25-.505.453l-.815 1.469a1.5 1.5 0 0 1-1.311.772H11.43a1.5 1.5 0 0 1-1.31-.772l-.816-1.47a1.07 1.07 0 0 0-.505-.452a8 8 0 0 1-1.457-.847a1.07 1.07 0 0 0-.652-.214l-1.73.036a1.5 1.5 0 0 1-1.326-.745l-.618-1.062a1.5 1.5 0 0 1 .016-1.537l.923-1.512c.121-.198.167-.431.146-.662a8.3 8.3 0 0 1 0-1.527a1.07 1.07 0 0 0-.146-.661Z" />
                    <circle cx="12.063" cy="12.008" r="3.5" />
                </g>
            </svg>

        );
    }

    if (param.icon == "back") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width={param.height||"1em"} height={param.height||"1em"} viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 6s-6 4.419-6 6s6 6 6 6" />
            </svg>

        );
    }

    if (param.icon == "replay") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width={param.height||"1em"} height={param.height||"1em"} viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5">
                    <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2a9.98 9.98 0 0 1 7.6 3.5" />
                    <path d="M20 2.5V6h-3.5m-.555 6.358c-.176.626-1.012 1.07-2.682 1.955c-1.615.856-2.422 1.284-3.073 1.112a1.66 1.66 0 0 1-.712-.392C9 14.583 9 13.709 9 11.963c0-1.747 0-2.62.478-3.07c.198-.186.443-.321.712-.393c.65-.172 1.458.256 3.073 1.113c1.67.886 2.506 1.328 2.682 1.955c.073.259.073.531 0 .79" />
                </g>
            </svg>


        );
    }

    if (param.icon == "horizontal") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width={param.height||"1em"} height={param.height||"1em"} viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2 6v12M22 6v12M13 3h-2c-2.357 0-3.536 0-4.268.732S6 5.643 6 8v8c0 2.357 0 3.535.732 4.268S8.643 21 11 21h2c2.357 0 3.535 0 4.268-.732C18 19.535 18 18.357 18 16V8c0-2.357 0-3.536-.732-4.268C16.535 3 15.357 3 13 3" />
            </svg>



        );
    }

    if (param.icon == "grid") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width={param.height||"1em"} height={param.height||"1em"} viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <path fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5" d="M3.889 9.663C4.393 10 5.096 10 6.5 10s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C10 8.607 10 7.904 10 6.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C8.607 3 7.904 3 6.5 3s-2.107 0-2.611.337a2 2 0 0 0-.552.552C3 4.393 3 5.096 3 6.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Zm11 0C15.393 10 16.096 10 17.5 10s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C21 8.607 21 7.904 21 6.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C19.607 3 18.904 3 17.5 3s-2.107 0-2.611.337a2 2 0 0 0-.552.552C14 4.393 14 5.096 14 6.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Zm-11 11C4.393 21 5.096 21 6.5 21s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C10 19.607 10 18.904 10 17.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C8.607 14 7.904 14 6.5 14s-2.107 0-2.611.337a2 2 0 0 0-.552.552C3 15.393 3 16.096 3 17.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Zm11 0C15.393 21 16.096 21 17.5 21s2.107 0 2.611-.337c.218-.146.406-.334.552-.552C21 19.607 21 18.904 21 17.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C19.607 14 18.904 14 17.5 14s-2.107 0-2.611.337a2 2 0 0 0-.552.552C14 15.393 14 16.096 14 17.5s0 2.107.337 2.611c.146.218.334.406.552.552Z" />
            </svg>

        );
    }

     if (param.icon == "rotate") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width={param.height||"1em"} height={param.height||"1em"} viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 15c0 3.3 0 4.95 1.025 5.975S6.7 22 10 22s4.95 0 5.975-1.025S17 18.3 17 15s0-4.95-1.025-5.975S13.3 8 10 8S5.05 8 4.025 9.025S3 11.7 3 15M14.42 2l-1.346 1.11C12.358 3.701 12 3.996 12 4.364h1c3.771 0 5.657 0 6.828 1.171S21 8.592 21 12.364V13" />
            </svg>


        );
    }



}

export default Icons;