import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import {
  AboutPage,
  AccountRecoveryPage,
  AdminDashboardPage,
  AdminMentorsPage,
  AdminReportsPage,
  AdminServicesPage,
  AdminSettingsPage,
  AdminStartupsPage,
  AdminUsersPage,
  BookingPage,
  ContactPage,
  FounderDashboardPage,
  FounderProfilePage,
  FounderRequestsPage,
  FounderAnalyticsPage,
  FounderUploadPage,
  HomePage,
  LoginPage,
  MentorDashboardPage,
  MentorAvailabilityPage,
  MentorCalendarPage,
  MentorDirectoryPage,
  MentorProfileSettingsPage,
  MentorServiceCreatePage,
  MentorRequestsPage,
  MentorAnalyticsPage,
  MentorProfilePage,
  MentorsPage,
  NotFoundPage,
  PrivacyPage,
  ServiceRequestPage,
  ServicesPage,
  SignUpPage,
  StartupProfilePage,
  StartupShowcasePage,
  TermsPage,
  UserDashboardPage,
} from "./pages";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/startups" element={<StartupShowcasePage />} />
        <Route path="/startups/verdant-ai" element={<StartupProfilePage />} />
        <Route path="/mentors" element={<MentorsPage />} />
        <Route path="/mentors/dr-aris-thorne" element={<MentorProfilePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/request" element={<ServiceRequestPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/recover" element={<AccountRecoveryPage />} />

      <Route path="/dashboard/user" element={<UserDashboardPage />} />
      <Route path="/dashboard/founder" element={<FounderDashboardPage />} />
      <Route path="/dashboard/founder/profile" element={<FounderProfilePage />} />
      <Route path="/dashboard/founder/requests" element={<FounderRequestsPage />} />
      <Route path="/dashboard/founder/analytics" element={<FounderAnalyticsPage />} />
      <Route path="/dashboard/founder/upload" element={<FounderUploadPage />} />
      <Route path="/dashboard/mentor" element={<MentorDashboardPage />} />
      <Route path="/dashboard/mentor/profile" element={<MentorProfileSettingsPage />} />
      <Route path="/dashboard/mentor/directory" element={<MentorDirectoryPage />} />
      <Route path="/dashboard/mentor/requests" element={<MentorRequestsPage />} />
      <Route path="/dashboard/mentor/analytics" element={<MentorAnalyticsPage />} />
      <Route path="/dashboard/mentor/calendar" element={<MentorCalendarPage />} />
      <Route path="/dashboard/mentor/availability" element={<MentorAvailabilityPage />} />
      <Route path="/dashboard/mentor/services/new" element={<MentorServiceCreatePage />} />
      <Route path="/dashboard/admin" element={<AdminDashboardPage />} />
      <Route path="/dashboard/admin/users" element={<AdminUsersPage />} />
      <Route path="/dashboard/admin/startups" element={<AdminStartupsPage />} />
      <Route path="/dashboard/admin/mentors" element={<AdminMentorsPage />} />
      <Route path="/dashboard/admin/services" element={<AdminServicesPage />} />
      <Route path="/dashboard/admin/reports" element={<AdminReportsPage />} />
      <Route path="/dashboard/admin/settings" element={<AdminSettingsPage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
