module.exports = {
  ensureAuthenticated: function (req, res, next) {
    if (req.isAuthenticated()) {
      return next();
    }
    req.flash('error_msg', 'You are not authorized to access this page');
    res.redirect('/login');
  },
  ensureVerified: function (req, res, next) {
    if (req.isAuthenticated()) {
      if (req.user.verified) {
        return next();
      }
      req.flash('error_msg', 'Your account is pending verification. Please wait for admin approval.');
      res.redirect('/dashboard');
    } else {
      req.flash('error_msg', 'You are not authorized to access this page');
      res.redirect('/login');
    }
  },
  ensureAdmin: function (req, res, next) {
    if (req.isAuthenticated()) {
      if (req.user.isAdmin) {
        return next();
      }
      req.flash('error_msg', 'You are not authorized to access this page');
      res.redirect('/admin/signin');
    }
    req.flash('error_msg', 'You are not authorized to access this page');
    res.redirect('/admin/signin');
  }
};