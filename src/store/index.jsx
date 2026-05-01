/* eslint-disable react-refresh/only-export-components */
import { create } from "zustand";


export const userInfo = create( (set) => ({
    value : {},
    setUserInfo: (newUserInfo ) => set(() => ( {value : newUserInfo }))
}) )

export const Loader = create((set) => ({
    index: false,
    openLoader: () => set(() => ({ index:true})),
    closeLoader: () => set(() => ({ index:false}))
}))
