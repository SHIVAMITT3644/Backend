
const express = require('express');
const validate = require('../middlewares/validate');

const router = express.Router();

// ================= MIDDLEWARES =================

const {
    authenticate,
    authorize
} = require('../middlewares/auth.middleware');


// ================= SOCIETY MODULE =================

const societyController = require('../modules/society/controllers/society.controller');

const {
    createSocietySchema,
    updateSocietySchema
} = require('../modules/society/validators/society.validation');

router.route('/societies')
    .post(validate(createSocietySchema), societyController.createSociety)
    .get(societyController.getAllSocieties);

router.route('/societies/:id')
    .get(societyController.getSocietyById)
    .patch(validate(updateSocietySchema), societyController.updateSociety)
    .delete(societyController.deleteSociety);


// ================= ANNOUNCEMENT MODULE =================

const announcementController = require('../modules/announcement/controllers/announcement.controller');

const {
    createAnnouncementSchema,
    updateAnnouncementSchema
} = require('../modules/announcement/validators/announcement.validation');

router.route('/announcements')
    .post(validate(createAnnouncementSchema), announcementController.createAnnouncement)
    .get(announcementController.getAllAnnouncements);

router.route('/announcements/:id')
    .get(announcementController.getAnnouncementById)
    .patch(validate(updateAnnouncementSchema), announcementController.updateAnnouncement)
    .delete(announcementController.deleteAnnouncement);


// ================= SERVICE MODULE =================

const serviceController = require('../modules/service/controllers/service.controller');

const providerController = require('../modules/service/controllers/service-provider.controller');

const {
    createServiceSchema,
    updateServiceSchema,
    createProviderSchema,
    updateProviderSchema,
    addRatingSchema
} = require('../modules/service/validators/service.validation');

// Service categories
router.route('/services')
    .post(validate(createServiceSchema), serviceController.createService)
    .get(serviceController.getAllServices);

router.route('/services/:id')
    .get(serviceController.getServiceById)
    .patch(validate(updateServiceSchema), serviceController.updateService)
    .delete(serviceController.deleteService);


// Service providers
router.route('/service-providers')
    .post(validate(createProviderSchema), providerController.createProvider)
    .get(providerController.getAllProviders);

router.get(
    '/service-providers/by-service/:serviceId',
    providerController.getProvidersByService
);

router.route('/service-providers/:id')
    .get(providerController.getProviderById)
    .patch(validate(updateProviderSchema), providerController.updateProvider)
    .delete(providerController.deleteProvider);

router.post(
    '/service-providers/:id/ratings',
    validate(addRatingSchema),
    providerController.addRating
);


// ================= USER AUTHENTICATION =================

const authController = require('../modules/user/controllers/auth.controller');

const {
    loginSchema
} = require('../modules/user/validators/auth.validation');

// Login
router.post(
    '/auth/login',
    validate(loginSchema),
    authController.login
);


// ================= USER MANAGEMENT =================

const userController = require('../modules/user/controllers/user.controller');

const {
    createUserSchema,
    updateUserSchema
} = require('../modules/user/validators/user.validation');

// Only authenticated admins can manage users
router.route('/users')
    .post(
        authenticate,
        authorize('admin'),
        validate(createUserSchema),
        userController.createUser
    )
    .get(
        authenticate,
        authorize('admin'),
        userController.getAllUsers
    );

router.route('/users/:id')
    .get(
        authenticate,
        authorize('admin'),
        userController.getUserById
    )
    .patch(
        authenticate,
        authorize('admin'),
        validate(updateUserSchema),
        userController.updateUser
    )
    .delete(
        authenticate,
        authorize('admin'),
        userController.deleteUser
    );


// ================= FLAT MODULE =================

const flatController = require('../modules/flat/controllers/flat.controller');

const {
    createFlatSchema,
    updateFlatSchema,
    assignFlatSchema
} = require('../modules/flat/validators/flat.validation');

// Create flat - Admin only
router.post(
    '/flats',
    authenticate,
    authorize('admin'),
    validate(createFlatSchema),
    flatController.createFlat
);

// Get all flats - Admin, Flat Owner and Guard
router.get(
    '/flats',
    authenticate,
    authorize('admin', 'flatOwner', 'guard'),
    flatController.getAllFlats
);

// Get flat by ID
router.get(
    '/flats/:id',
    authenticate,
    authorize('admin', 'flatOwner', 'guard'),
    flatController.getFlatById
);

// Assign flat to Flat Owner - Admin only
router.patch(
    '/flats/:id/assign',
    authenticate,
    authorize('admin'),
    validate(assignFlatSchema),
    flatController.assignFlat
);

// Make flat vacant - Admin only
router.patch(
    '/flats/:id/vacant',
    authenticate,
    authorize('admin'),
    flatController.makeFlatVacant
);

// Update flat details - Admin only
router.patch(
    '/flats/:id',
    authenticate,
    authorize('admin'),
    validate(updateFlatSchema),
    flatController.updateFlat
);

// Delete flat - Admin only
router.delete(
    '/flats/:id',
    authenticate,
    authorize('admin'),
    flatController.deleteFlat
);

// ================= FAMILY MEMBER MODULE =================

const familyMemberController = require('../modules/family-member/controllers/family-member.controller');

const {
    createFamilyMemberSchema,
    updateFamilyMemberSchema
} = require('../modules/family-member/validators/family-member.validation');


// ================= FAMILY MEMBER ROUTES =================

// Create family member - Admin and Flat Owner
router.post(
    '/family-members',
    authenticate,
    authorize('admin', 'flatOwner'),
    validate(createFamilyMemberSchema),
    familyMemberController.createFamilyMember
);

// Get all family members in society - Admin only
router.get(
    '/family-members',
    authenticate,
    authorize('admin'),
    familyMemberController.getAllFamilyMembers
);

// Get family members by flat - Admin and Flat Owner
router.get(
    '/family-members/by-flat/:flatId',
    authenticate,
    authorize('admin', 'flatOwner'),
    familyMemberController.getFamilyMembersByFlat
);

// Get one family member - Admin and Flat Owner
router.get(
    '/family-members/:id',
    authenticate,
    authorize('admin', 'flatOwner'),
    familyMemberController.getFamilyMemberById
);

// Update family member - Admin and Flat Owner
router.patch(
    '/family-members/:id',
    authenticate,
    authorize('admin', 'flatOwner'),
    validate(updateFamilyMemberSchema),
    familyMemberController.updateFamilyMember
);

// Delete family member - Admin and Flat Owner
router.delete(
    '/family-members/:id',
    authenticate,
    authorize('admin', 'flatOwner'),
    familyMemberController.deleteFamilyMember
);

// ================= VEHICLE MODULE =================

const vehicleController = require('../modules/vehicle/controllers/vehicle.controller');

const {
    createVehicleSchema,
    updateVehicleSchema
} = require('../modules/vehicle/validators/vehicle.validation');


// ================= VEHICLE ROUTES =================

// Create vehicle - Admin and Flat Owner
router.post(
    '/vehicles',
    authenticate,
    authorize('admin', 'flatOwner'),
    validate(createVehicleSchema),
    vehicleController.createVehicle
);

// Get all vehicles - Admin only
router.get(
    '/vehicles',
    authenticate,
    authorize('admin'),
    vehicleController.getAllVehicles
);

// Get vehicles by flat - Admin and Flat Owner
router.get(
    '/vehicles/by-flat/:flatId',
    authenticate,
    authorize('admin', 'flatOwner'),
    vehicleController.getVehiclesByFlat
);

// Get vehicle by ID - Admin and Flat Owner
router.get(
    '/vehicles/:id',
    authenticate,
    authorize('admin', 'flatOwner'),
    vehicleController.getVehicleById
);

// Update vehicle - Admin and Flat Owner
router.patch(
    '/vehicles/:id',
    authenticate,
    authorize('admin', 'flatOwner'),
    validate(updateVehicleSchema),
    vehicleController.updateVehicle
);

// Delete vehicle - Admin and Flat Owner
router.delete(
    '/vehicles/:id',
    authenticate,
    authorize('admin', 'flatOwner'),
    vehicleController.deleteVehicle
);

// ================= DOMESTIC STAFF MODULE =================

const domesticStaffController = require('../modules/domestic-staff/controllers/domestic-staff.controller');

const {
    createDomesticStaffSchema,
    updateDomesticStaffSchema
} = require('../modules/domestic-staff/validators/domestic-staff.validation');


 // ================= DOMESTIC STAFF ROUTES =================

// Create domestic staff - Admin and Flat Owner
router.post(
    '/domestic-staff',
    authenticate,
    authorize('admin', 'flatOwner'),
    validate(createDomesticStaffSchema),
    domesticStaffController.createDomesticStaff
);

// Get all domestic staff - Admin and Guard
router.get(
    '/domestic-staff',
    authenticate,
    authorize('admin', 'guard'),
    domesticStaffController.getAllDomesticStaff
);

// Get domestic staff by flat - Admin, Flat Owner and Guard
router.get(
    '/domestic-staff/by-flat/:flatId',
    authenticate,
    authorize('admin', 'flatOwner', 'guard'),
    domesticStaffController.getDomesticStaffByFlat
);

// Get one domestic staff record - Admin, Flat Owner and Guard
router.get(
    '/domestic-staff/:id',
    authenticate,
    authorize('admin', 'flatOwner', 'guard'),
    domesticStaffController.getDomesticStaffById
);

// Update domestic staff - Admin and Flat Owner
router.patch(
    '/domestic-staff/:id',
    authenticate,
    authorize('admin', 'flatOwner'),
    validate(updateDomesticStaffSchema),
    domesticStaffController.updateDomesticStaff
);

// Delete domestic staff - Admin and Flat Owner
router.delete(
    '/domestic-staff/:id',
    authenticate,
    authorize('admin', 'flatOwner'),
    domesticStaffController.deleteDomesticStaff
);


// ================= STAFF ATTENDANCE MODULE =================

const attendanceController = require('../modules/staff-attendance/controllers/staff-attendance.controller');

const {
    createAttendanceSchema
} = require('../modules/staff-attendance/validators/staff-attendance.validation');


// ================= STAFF ATTENDANCE ROUTES =================

// Mark attendance - Guard only
router.post(
    '/staff-attendance',
    authenticate,
    authorize('guard'),
    validate(createAttendanceSchema),
    attendanceController.markAttendance
);


// Get attendance history - Admin and Flat Owner
router.get(
    '/staff-attendance',
    authenticate,
    authorize('admin', 'flatOwner'),
    attendanceController.getAllAttendance
);

// Get attendance by ID - Admin and Flat Owner
router.get(
    '/staff-attendance/:id',
    authenticate,
    authorize('admin', 'flatOwner'),
    attendanceController.getAttendanceById
);



module.exports = router;
