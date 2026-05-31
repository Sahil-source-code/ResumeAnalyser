const express=require('express')
const authrouter=express.Router()
const authcontroller=require('../controllers/auth.controller')
const authmiddleware=require("../middlewares/auth.middleware")

/**
 * @routes POST  /api/auth/register
 * @description Resgister new user
 * @access public
 */

authrouter.post("/register",authcontroller.registercontroller)
/**
 * @routes
 * @description
 * @access
 */
authrouter.post("/login",authcontroller.logincontroller)
/**
 * @routes   GET /api/auth/request
 * @description
 * @access public
 */
authrouter.get("/logout",authcontroller.logoutusercontroller)
/**
 * @routes   GET /api/auth/get-me
 * @description  get current logged inuser deatil
 * @access privatye
 */
authrouter.get("/get-me",authmiddleware.authuser,authcontroller.getmecontroller)

module.exports=authrouter;