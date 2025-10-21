export interface Ipassword extends IForgetpassword{
    newPassword:string
}
export interface IForgetpassword {
    email:string,
}
export interface IResetpassword {
    resetCode:string
}
