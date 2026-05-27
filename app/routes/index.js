const SessionHandler = require("./session");
const ProfileHandler = require("./profile");
const BenefitsHandler = require("./benefits");
const ContributionsHandler = require("./contributions");
const AllocationsHandler = require("./allocations");
const MemosHandler = require("./memos");
const ResearchHandler = require("./research");
const tutorialRouter = require("./tutorial");
const ErrorHandler = require("./error").errorHandler;

const index = (app, db) => {

    "use strict";

    const sessionHandler = new SessionHandler(db);
    const profileHandler = new ProfileHandler(db);
    const benefitsHandler = new BenefitsHandler(db);
    const contributionsHandler = new ContributionsHandler(db);
    const allocationsHandler = new AllocationsHandler(db);
    const memosHandler = new MemosHandler(db);
    const researchHandler = new ResearchHandler(db);

    // Middleware to check if a user is logged in
    const isLoggedIn = sessionHandler.isLoggedInMiddleware;

    //Middleware to check if user has admin rights
    const isAdmin = sessionHandler.isAdminUserMiddleware;

    // The main page of the app
    app.get("/", sessionHandler.displayWelcomePage);

    // Login form
    app.get("/login", sessionHandler.displayLoginPage);
    app.post("/login", sessionHandler.handleLoginRequest);

    // Signup form
    app.get("/signup", sessionHandler.displaySignupPage);
    app.post("/signup", sessionHandler.handleSignup);

    // Logout page
    app.get("/logout", sessionHandler.displayLogoutPage);

    // The main page of the app
    app.get("/dashboard", isLoggedIn, sessionHandler.displayWelcomePage);

    // Profile page
    app.get("/profile", isLoggedIn, profileHandler.displayProfile);
    app.post("/profile", isLoggedIn, profileHandler.handleProfileUpdate);

    // Contributions Page
    app.get("/contributions", isLoggedIn, contributionsHandler.displayContributions);
const express = require('express');
const session = require('express-session');
const path = require('path');
const helmet = require('helmet');
const csrf = require('csurf');
const csrfProtection = csrf({ cookie: true });

const SessionHandler = require("./session");
const ProfileHandler = require("./profile");
const BenefitsHandler = require("./benefits");
const ContributionsHandler = require("./contributions");
const AllocationsHandler = require("./allocations");
const MemosHandler = require("./memos");
const ResearchHandler = require("./research");
const tutorialRouter = require("./tutorial");
const ErrorHandler = require("./error").errorHandler;

const app = express();
app.use(helmet());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: { secure: true }
}));

app.use(csrfProtection);

// ... (context around line 72) ...

app.post("/contributions", isLoggedIn, csrfProtection, contributionsHandler.handleContributionsUpdate);

// Benefits Page
app.get("/benefits", isLoggedIn, csrfProtection, benefitsHandler.displayBenefits);
app.post("/benefits", isLoggedIn, csrfProtection, benefitsHandler.updateBenefits);

// Allocations Page
app.get("/allocations/:userId", isLoggedIn, csrfProtection, allocationsHandler.displayAllocations);

// Memos Page
app.get("/memos", isLoggedIn, csrfProtection, memosHandler.displayMemos);
app.post("/memos", isLoggedIn, csrfProtection, memosHandler.addMemos);

// Handle redirect for learning resources link
app.get("/learn", isLoggedIn, csrfProtection, (req, res) => {
  // Validate URL before redirecting
  const url = req.query.url;
  if (!url || !url.startsWith('http')) {
    return res.status(400).send('Invalid URL');
  }
  return res.redirect(url);
});

// Research Page
app.get("/research", isLoggedIn, csrfProtection, researchHandler.displayResearch);

// Mount tutorial router
app.use("/tutorial", tutorialRouter);

// Error handling middleware
app.use(ErrorHandler);

module.exports = app;