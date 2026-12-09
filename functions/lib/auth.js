"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AUTHORIZED_ADMIN_UID = void 0;
exports.getAdminApp = getAdminApp;
exports.getAdminDb = getAdminDb;
exports.handleCorsAndMethod = handleCorsAndMethod;
exports.verifyAdminRequest = verifyAdminRequest;
const app_1 = require("firebase-admin/app");
const auth_1 = require("firebase-admin/auth");
const firestore_1 = require("firebase-admin/firestore");
// Immutable authorized administrator UID — never read from request payload
exports.AUTHORIZED_ADMIN_UID = 'BoU6NZM9AUWVzJPFB3YgjcG3xfz2';
function getAdminApp() {
    if ((0, app_1.getApps)().length > 0) {
        return (0, app_1.getApp)();
    }
    const projectId = process.env.GCLOUD_PROJECT?.trim() ||
        process.env.FIREBASE_PROJECT_ID?.trim() ||
        undefined;
    return projectId ? (0, app_1.initializeApp)({ projectId }) : (0, app_1.initializeApp)();
}
function getAdminDb() {
    return (0, firestore_1.getFirestore)(getAdminApp());
}
function isAllowedOrigin(origin) {
    const extraOrigins = (process.env.ALLOWED_ORIGINS ?? '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
    if (extraOrigins.includes(origin)) {
        return true;
    }
    let parsed;
    try {
        parsed = new URL(origin);
    }
    catch {
        return false;
    }
    if (parsed.protocol === 'http:' &&
        (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')) {
        return true;
    }
    if (parsed.protocol !== 'https:') {
        return false;
    }
    const host = parsed.hostname.toLowerCase();
    return (host === 'specora-aed7b.web.app' ||
        host === 'specora-aed7b.firebaseapp.com' ||
        host.endsWith('.netlify.app') ||
        host.endsWith('.run.app'));
}
function handleCorsAndMethod(req, res, allowedMethods) {
    const origin = typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';
    res.setHeader('Vary', 'Origin');
    res.setHeader('Cache-Control', 'no-store');
    if (origin) {
        if (!isAllowedOrigin(origin)) {
            res.status(403).json({
                error: 'Origin not allowed by DialSpecs admin API policy.',
                code: 'FORBIDDEN_ORIGIN',
            });
            return false;
        }
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Access-Control-Allow-Methods', [...allowedMethods, 'OPTIONS'].join(', '));
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        res.setHeader('Access-Control-Max-Age', '3600');
    }
    if (req.method === 'OPTIONS') {
        res.status(204).send('');
        return false;
    }
    if (!allowedMethods.includes(req.method)) {
        res.setHeader('Allow', [...allowedMethods, 'OPTIONS'].join(', '));
        res.status(405).json({
            error: `Method ${req.method} not allowed.`,
            code: 'METHOD_NOT_ALLOWED',
        });
        return false;
    }
    return true;
}
async function verifyAdminRequest(req) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return {
            ok: false,
            status: 401,
            code: 'UNAUTHENTICATED',
            error: 'Administrator Bearer token is required.',
        };
    }
    const token = authHeader.slice('Bearer '.length).trim();
    if (!token) {
        return {
            ok: false,
            status: 401,
            code: 'UNAUTHENTICATED',
            error: 'Missing Firebase ID token.',
        };
    }
    try {
        const decoded = await (0, auth_1.getAuth)(getAdminApp()).verifyIdToken(token, true);
        if (decoded.uid !== exports.AUTHORIZED_ADMIN_UID) {
            return {
                ok: false,
                status: 403,
                code: 'FORBIDDEN_ADMIN',
                error: 'Forbidden: Only the authorized DialSpecs administrator UID may modify catalog records.',
            };
        }
        return {
            ok: true,
            uid: decoded.uid,
            email: decoded.email,
        };
    }
    catch (error) {
        const code = typeof error === 'object' && error !== null && 'code' in error
            ? String(error.code)
            : '';
        if (code === 'auth/id-token-revoked' || code === 'auth/id-token-expired') {
            return {
                ok: false,
                status: 401,
                code: 'TOKEN_EXPIRED',
                error: 'Administrator session expired or revoked. Please sign in again.',
            };
        }
        return {
            ok: false,
            status: 401,
            code: 'INVALID_TOKEN',
            error: 'Unable to verify Firebase administrator authentication token.',
        };
    }
}
//# sourceMappingURL=auth.js.map