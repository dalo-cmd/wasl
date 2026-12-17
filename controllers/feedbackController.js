import { Feedback } from '../models/index.js';

export const submitFeedback = async (req, res) => {
    const userId = req.session.user?.id;
    const rating = req.body?.rating;
    const comment = typeof req.body?.feedbackComment === 'string'
        ? req.body.feedbackComment.trim() : '';

    if (!req.body?._token || req.body._token !== req.session.formToken) {
        return res.status(403).render('error', { message: 'حدّثي الصفحة ثم أعيدي إرسال التقييم.' });
    }
    if (!/^[1-5]$/.test(rating ?? '') || typeof rating !== 'string' || !comment || comment.length > 1000) {
        return res.status(422).render('error', { message: 'اختاري تقييمًا من 1 إلى 5 وأدخلي تعليقًا من 1 إلى 1000 حرف.' });
    }

    await Feedback.create({ user_id: userId, rating: Number(rating), comment });
    res.redirect(303, '/?feedback=saved');
};
