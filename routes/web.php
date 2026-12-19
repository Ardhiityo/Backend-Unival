<?php

use App\Http\Controllers\AboutController;
use App\Http\Controllers\ContactSectionController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FacultySectionController;
use App\Http\Controllers\HeroSectionController;
use App\Http\Controllers\MissionController;
use App\Http\Controllers\NewsSectionController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ServiceSectionController;
use App\Http\Controllers\StatisticSectionController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\VisionController;
use App\Http\Controllers\SocialMediaController;
use Illuminate\Support\Facades\Route;

Route::get('/', [UserController::class, 'check_authentication']);

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index']);

    Route::get('/news', [NewsSectionController::class, 'index']);
    Route::get('/news/create', [NewsSectionController::class, 'create']);
    Route::post('/news', [NewsSectionController::class, 'store']);
    Route::get('/news/{newsId}', [NewsSectionController::class, 'edit']);
    Route::patch('/news/{newsId}/update-status', [NewsSectionController::class, 'update_status']);
    Route::put('/news/{newsId}', [NewsSectionController::class, 'update']);
    Route::delete('/news/{newsId}', [NewsSectionController::class, 'destroy']);

    Route::get('/faculties', [FacultySectionController::class, 'index']);
    Route::post('/faculties', [FacultySectionController::class, 'store']);
    Route::patch('/faculties/{facultyId}', [FacultySectionController::class, 'update']);
    Route::delete('/faculties/{facultyId}', [FacultySectionController::class, 'destroy']);

    Route::get('/contacts/social-media', [SocialMediaController::class, 'index']);
    Route::post('/contacts/social-media', [SocialMediaController::class, 'store']);
    Route::put('/contacts/social-media/{socialMediaId}', [SocialMediaController::class, 'update']);
    Route::delete('/contacts/social-media/{socialMediaId}', [SocialMediaController::class, 'destroy']);

    Route::get('/vision/missions', [MissionController::class, 'index']);
    Route::post('/vision/missions', [MissionController::class, 'store']);
    Route::put('/vision/missions/{missionId}', [MissionController::class, 'update']);
    Route::delete('/vision/missions/{missionId}', [MissionController::class, 'destroy']);

    Route::get('/vision', [VisionController::class, 'index']);
    Route::get('/vision/create', [VisionController::class, 'create']);
    Route::get('/vision/{visionId}', [VisionController::class, 'edit']);
    Route::post('/vision', [VisionController::class, 'store']);
    Route::put('/vision/{visionId}', [VisionController::class, 'update']);
    Route::delete('/vision/{visionId}', [VisionController::class, 'destroy']);

    Route::get('/contacts', [ContactSectionController::class, 'index']);
    Route::post('/contacts', [ContactSectionController::class, 'store']);
    Route::patch('/contacts/{contactId}', [ContactSectionController::class, 'update']);
    Route::delete('/contacts/{contactId}', [ContactSectionController::class, 'destroy']);

    Route::get('/services', [ServiceSectionController::class, 'index']);
    Route::post('/services', [ServiceSectionController::class, 'store']);
    Route::patch('/services/{serviceId}', [ServiceSectionController::class, 'update']);
    Route::delete('/services/{serviceId}', [ServiceSectionController::class, 'destroy']);

    Route::get('/statistics', [StatisticSectionController::class, 'index']);
    Route::post('/statistics', [StatisticSectionController::class, 'store']);
    Route::patch('/statistics/{statisticId}', [StatisticSectionController::class, 'update']);
    Route::delete('/statistics/{statisticId}', [StatisticSectionController::class, 'destroy']);

    Route::get('/about-sections', [AboutController::class, 'index']);
    Route::get('/about-sections/create', [AboutController::class, 'create']);
    Route::get('/about-sections/edit-image', [AboutController::class, 'edit_image']);
    Route::get('/about-sections/edit-label', [AboutController::class, 'edit_label']);
    Route::post('/about-sections', [AboutController::class, 'store']);
    Route::get('/about-sections/{aboutId}', [AboutController::class, 'edit']);
    Route::patch('/about-sections/{aboutId}/edit-image', [AboutController::class, 'update_about_image']);
    Route::patch('/about-sections/{aboutId}/edit-label', [AboutController::class, 'update_about_label']);
    Route::patch('/about-sections/{aboutId}', [AboutController::class, 'update']);
    Route::delete('/about-sections/{aboutId}', [AboutController::class, 'destroy']);

    Route::get('/hero-sections', [HeroSectionController::class, 'index']);
    Route::get('/hero-sections/edit-image', [HeroSectionController::class, 'edit_image']);
    Route::get('/hero-sections/edit-label', [HeroSectionController::class, 'edit_label']);
    Route::post('/hero-sections', [HeroSectionController::class, 'store']);
    Route::patch('/hero-sections/{heroSectionId}/edit-image', [HeroSectionController::class, 'update_hero_image']);
    Route::patch('/hero-sections/{heroSectionId}/edit-label', [HeroSectionController::class, 'update_label']);
    Route::patch('/hero-sections/{heroSectionId}', [HeroSectionController::class, 'update']);
    Route::delete('/hero-sections/{heroSectionId}', [HeroSectionController::class, 'destroy']);

    Route::get('/users', [UserController::class, 'index']);
    Route::post('/users', [UserController::class, 'store']);
    Route::patch('/users/{userId}', [UserController::class, 'update']);
    Route::delete('/users/{userId}', [UserController::class, 'destroy']);

    Route::put('/profiles/{userId}', [ProfileController::class, 'update']);
});
