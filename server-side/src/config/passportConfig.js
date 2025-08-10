// import bcrypt from "bcryptjs";
// import passport from "passport";
// import { Strategy as LocalStrategy } from "passport-local";

// import User from "../models/user";

// passport.use(
//   new LocalStrategy(async (username, password, done) => {
//     try {
//       const user = await User.findOne({ username });
//       if (!user) return done(null, false, { message: "Invalid username" });

//       const isMatch = await bcrypt.compare(password, user.password);
//       if (!isMatch) return done(null, false, { message: "Invalid password" });

//     } catch (err) {
//       return done(err);
//     }
//   })
// );
// passport.deserializeUser (async (_id, done) => {
//     console.log("we are inside serializeUser");
//    const user=await User.findById(_id) ;
//    done(null,user);
   
//     });
