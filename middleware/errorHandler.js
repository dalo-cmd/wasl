export const errorHandler = (err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(500).render("error", {
    message: "حدث خطأ في الخادم، يرجى المحاولة لاحقًا.",
  });
};
