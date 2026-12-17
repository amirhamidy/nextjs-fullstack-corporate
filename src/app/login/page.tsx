const loginPage = () => {
    return (
        <div className="min-h-screen flex justify-center items-center relative h-full w-full overflow-hidden border border-white/[0.14] bg-[radial-gradient(ellipse_at_8%_0%,rgba(147,197,253,0.34),transparent_40%),radial-gradient(ellipse_at_95%_8%,rgba(56,130,246,0.30),transparent_42%),radial-gradient(ellipse_at_50%_110%,rgba(6,40,105,0.38),transparent_50%),linear-gradient(135deg,#0b1f4a_0%,#11336f_32%,#1d4f9e_62%,#0c2a64_100%)] shadow-[0_24px_80px_rgba(6,30,80,0.36),inset_0_1px_0_rgba(255,255,255,0.14)] before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(125deg,transparent_25%,rgba(147,197,253,0.04)_45%,rgba(200,225,255,0.09)_52%,transparent_72%)] before:content-[''] after:pointer-events-none after:absolute after:inset-x-[8%] after:top-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-white/30 after:to-transparent after:content-['']">

            <div className="text-[13px] max-w-[556px] w-full px-4">
                <form className="rounded-2xl p-3 w-full items-center flex justify-center flex-col  ">
                    <div className="my-2">
                        <img width='80px' src='/radco.png' />
                    </div>
                    <div className="font-thin text-xl">ورود  / / /  ثبت نام</div>
                    <div className="mt-5 w-full">
                        <input placeholder="شماره همراه" className="w-full border-b-2 font-thin text-xl border-white p-2 outline-0 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" type="number" />
                    </div>
                </form>
            </div>

        </div>
    )
}

export default loginPage