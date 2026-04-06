from fastapi import APIRouter

from app.api.articles import admin_router as admin_articles_router
from app.api.articles import meta_router as admin_article_meta_router
from app.api.articles import portal_router as portal_articles_router
from app.api.articles import tag_meta_router as admin_article_tag_meta_router
from app.api.auth import router as auth_router
from app.api.leads import admin_router as admin_leads_router
from app.api.leads import portal_router as portal_leads_router
from app.api.media import admin_router as admin_media_router
from app.api.media import portal_router as portal_media_router
from app.api.milestones import admin_router as admin_milestones_router
from app.api.milestones import router as portal_milestones_router
from app.api.pages import admin_router as admin_pages_router
from app.api.pages import portal_router as portal_pages_router
from app.api.site_settings import admin_router as admin_site_settings_router
from app.api.site_settings import portal_router as portal_site_settings_router
from app.api.system import router as system_router
from app.api.translation import admin_router as admin_translation_router
from app.api.visits import admin_router as admin_visits_router
from app.api.visits import router as portal_visits_router

router = APIRouter()
router.include_router(portal_articles_router)
router.include_router(admin_articles_router)
router.include_router(admin_article_meta_router)
router.include_router(admin_article_tag_meta_router)
router.include_router(auth_router)
router.include_router(portal_leads_router)
router.include_router(admin_leads_router)
router.include_router(portal_media_router)
router.include_router(admin_media_router)
router.include_router(portal_milestones_router)
router.include_router(admin_milestones_router)
router.include_router(portal_pages_router)
router.include_router(admin_pages_router)
router.include_router(portal_site_settings_router)
router.include_router(admin_site_settings_router)
router.include_router(admin_translation_router)
router.include_router(portal_visits_router)
router.include_router(admin_visits_router)
router.include_router(system_router)
