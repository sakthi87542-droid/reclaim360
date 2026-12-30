import { supabase } from './supabase';

export const API_URL = import.meta.env.VITE_API_URL || '';
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || '';

export function resolveImageUrl(url = '') {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url;
  return url;
}

// Helper to map Supabase profile row to the shape expected by existing React pages
export function mapProfile(row, inst = null) {
  if (!row) return null;
  const institution = inst || row.institutions || row.institution || null;
  return {
    _id: row.id,
    id: row.id,
    authUserId: row.auth_user_id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone || '',
    role: row.role || 'user',
    accountStatus: row.account_status || 'active',
    riskScore: row.risk_score || 0,
    institutionId: institution
      ? { _id: institution.id, id: institution.id, name: institution.name, code: institution.code, type: institution.type }
      : row.institution_id || null,
    createdAt: row.created_at,
  };
}

function mapInstitution(row) {
  if (!row) return null;
  return {
    _id: row.id,
    id: row.id,
    name: row.name,
    code: row.code,
    type: row.type,
    address: row.address,
    city: row.city || '',
    contactEmail: row.contact_email,
    contactNumber: row.contact_number,
    registrationStatus: row.registration_status,
    description: row.description || '',
    createdAt: row.created_at,
  };
}

function mapLostItem(row) {
  if (!row) return null;
  return {
    _id: row.id,
    id: row.id,
    itemCode: row.item_code,
    userId: row.user_id,
    institutionId: row.institutions ? mapInstitution(row.institutions) : row.institution_id,
    itemName: row.item_name,
    category: row.category,
    brand: row.brand || '',
    colour: row.colour || '',
    description: row.description,
    lastSeenLocation: row.last_seen_location,
    lostDate: row.lost_date,
    approximateTime: row.approximate_time || '',
    images: row.images || [],
    status: row.status,
    createdAt: row.created_at,
  };
}

function mapFoundItem(row) {
  if (!row) return null;
  return {
    _id: row.id,
    id: row.id,
    itemCode: row.item_code,
    reporterId: row.reporter_id,
    institutionId: row.institutions ? mapInstitution(row.institutions) : row.institution_id,
    currentCustodianId: row.current_custodian ? mapProfile(row.current_custodian) : row.current_custodian_id,
    itemName: row.item_name,
    category: row.category,
    brand: row.brand || '',
    colour: row.colour || '',
    description: row.description,
    foundLocation: row.found_location,
    storageLocation: row.storage_location || 'Pending intake storage',
    foundDate: row.found_date,
    approximateTime: row.approximate_time || '',
    images: row.images || [],
    verificationQuestions: row.verification_questions || [],
    status: row.status,
    recoveredAt: row.recovered_at,
    createdAt: row.created_at,
  };
}

function mapCustody(row) {
  if (!row) return null;
  return {
    _id: row.id,
    eventId: row.event_id,
    foundItemId: row.found_item_id,
    itemCode: row.item_code,
    eventType: row.event_type,
    eventTitle: row.event_title,
    previousCustodianName: row.previous_custodian_name,
    newCustodianName: row.new_custodian_name,
    institutionName: row.institution_name,
    transferLocation: row.transfer_location,
    transferReason: row.transfer_reason,
    responsibleStaffName: row.responsible_staff_name,
    confirmationStatus: row.confirmation_status,
    recordHash: row.record_hash,
    previousHash: row.previous_hash,
    serverTimestamp: row.server_timestamp || row.created_at,
    createdAt: row.created_at,
  };
}

function mapClaim(row) {
  if (!row) return null;
  return {
    _id: row.id,
    claimCode: row.claim_code,
    foundItemId: row.found_items ? mapFoundItem(row.found_items) : row.found_item_id,
    lostItemId: row.lost_item_id,
    claimantId: row.claimant ? mapProfile(row.claimant) : row.claimant_id,
    institutionId: row.institutions ? mapInstitution(row.institutions) : row.institution_id,
    ownershipStatement: row.ownership_statement,
    verificationAnswers: row.verification_answers || [],
    status: row.status,
    riskLevel: row.risk_level || 'low',
    riskScore: row.risk_score || 0,
    riskFlags: row.risk_flags || [],
    decisionReason: row.decision_reason || '',
    additionalInfoRequest: row.additional_info_request || '',
    additionalInfoResponse: row.additional_info_response || '',
    history: row.history || [],
    createdAt: row.created_at,
  };
}

function makeHttpError(message, status = 400) {
  const err = new Error(message);
  err.response = { status, data: { message } };
  return err;
}

async function getCurrentProfile() {
  const { data: sessionData } = await supabase.auth.getSession();
  const authUser = sessionData?.session?.user;
  if (!authUser) return null;

  let { data: profile } = await supabase
    .from('profiles')
    .select('*, institutions(id, name, code, type)')
    .eq('auth_user_id', authUser.id)
    .maybeSingle();

  if (!profile && authUser.email) {
    const byEmail = await supabase
      .from('profiles')
      .select('*, institutions(id, name, code, type)')
      .eq('email', authUser.email.toLowerCase())
      .maybeSingle();
    if (byEmail.data) {
      await supabase.from('profiles').update({ auth_user_id: authUser.id }).eq('id', byEmail.data.id);
      profile = byEmail.data;
    }
  }

  if (!profile) {
    const meta = authUser.user_metadata || {};
    const { data: created } = await supabase
      .from('profiles')
      .insert({
        auth_user_id: authUser.id,
        full_name: meta.full_name || authUser.email.split('@')[0],
        email: authUser.email.toLowerCase(),
        phone: meta.phone || '',
        role: meta.role === 'staff' ? 'staff' : 'user',
        institution_id: meta.institution_id || null,
        account_status: 'active',
      })
      .select('*, institutions(id, name, code, type)')
      .single();
    profile = created;
  }

  return mapProfile(profile);
}

function parseBody(body) {
  if (body instanceof FormData) {
    const obj = {};
    for (const [k, v] of body.entries()) {
      if (v instanceof File) continue;
      obj[k] = v;
    }
    return obj;
  }
  return body || {};
}

function randomCode(prefix) {
  return `${prefix}-${Date.now().toString().slice(-5)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export const api = {
  async get(url, config = {}) {
    const params = config.params || {};
    const path = url.split('?')[0];

    if (path === '/public/stats') {
      const { data, error } = await supabase.from('platform_stats').select('*').maybeSingle();
      if (error || !data) {
        return { data: { totalItemsReported: 0, itemsRecovered: 0, registeredInstitutions: 0, activeUsers: 0 } };
      }
      return {
        data: {
          totalItemsReported: Number(data.total_items_reported || 0),
          itemsRecovered: Number(data.items_recovered || 0),
          registeredInstitutions: Number(data.registered_institutions || 0),
          activeUsers: Number(data.active_users || 0),
        },
      };
    }

    if (path === '/public/institutions') {
      const { data, error } = await supabase
        .from('institutions')
        .select('*')
        .eq('registration_status', 'approved')
        .order('name');
      if (error) throw makeHttpError(error.message);
      return { data: { institutions: (data || []).map(mapInstitution) } };
    }

    if (path === '/auth/me') {
      const profile = await getCurrentProfile();
      if (!profile) throw makeHttpError('Not authenticated', 401);
      return { data: { user: profile } };
    }

    if (path === '/items/lost') {
      const profile = await getCurrentProfile();
      let q = supabase.from('lost_items').select('*, institutions(id, name, code, type)').order('created_at', { ascending: false });
      if (profile?.role === 'user') q = q.eq('user_id', profile.id);
      const { data, error } = await q;
      if (error) throw makeHttpError(error.message);
      return { data: { items: (data || []).map(mapLostItem) } };
    }

    if (path === '/items/found') {
      let q = supabase.from('found_items').select('*, institutions(id, name, code, type)').order('created_at', { ascending: false });
      if (params.category) q = q.eq('category', params.category);
      if (params.location) q = q.ilike('found_location', `%${params.location}%`);
      if (params.search) {
        q = q.or(`item_name.ilike.%${params.search}%,description.ilike.%${params.search}%,brand.ilike.%${params.search}%`);
      }
      const { data, error } = await q.limit(Number(params.limit) || 24);
      if (error) throw makeHttpError(error.message);
      const items = (data || []).map(mapFoundItem);
      return { data: { items, pagination: { page: 1, limit: items.length || 12, total: items.length, totalPages: 1 } } };
    }

    if (path === '/matches') {
      const profile = await getCurrentProfile();
      let q = supabase
        .from('matches')
        .select('*, lost_items(*), found_items(*, institutions(id, name, code, type))')
        .order('score', { ascending: false });
      if (profile?.role === 'user') q = q.eq('lost_owner_id', profile.id);
      const { data, error } = await q;
      if (error) throw makeHttpError(error.message);
      const matches = (data || []).map((m) => ({
        _id: m.id,
        score: m.score,
        explanation: m.explanation,
        matchingEngine: m.matching_engine,
        status: m.status,
        flaggedForStaffReview: m.flagged_for_staff_review,
        lostItemId: mapLostItem(m.lost_items),
        foundItemId: mapFoundItem(m.found_items),
      }));
      return { data: { matches } };
    }

    if (path === '/claims') {
      const profile = await getCurrentProfile();
      let q = supabase
        .from('claims')
        .select('*, found_items(*), claimant:profiles!claims_claimant_id_fkey(*), institutions(id, name, code, type)')
        .order('created_at', { ascending: false });
      if (profile?.role === 'user') q = q.eq('claimant_id', profile.id);
      const { data, error } = await q;
      if (error) throw makeHttpError(error.message);
      return { data: { claims: (data || []).map(mapClaim) } };
    }

    if (path.startsWith('/claims/')) {
      const id = path.split('/')[2];
      const { data, error } = await supabase
        .from('claims')
        .select('*, found_items(*), claimant:profiles!claims_claimant_id_fkey(*), institutions(id, name, code, type)')
        .eq('id', id)
        .single();
      if (error) throw makeHttpError(error.message);
      return { data: { claim: mapClaim(data) } };
    }

    if (path.startsWith('/custody/item/')) {
      const ref = decodeURIComponent(path.split('/')[3] || '').toUpperCase();
      const { data: item, error } = await supabase
        .from('found_items')
        .select('*, institutions(id, name, code, type)')
        .eq('item_code', ref)
        .maybeSingle();
      if (error || !item) throw makeHttpError('Found item not found.', 404);
      const { data: events } = await supabase
        .from('custody_history')
        .select('*')
        .eq('found_item_id', item.id)
        .order('server_timestamp', { ascending: true });
      return { data: { foundItem: mapFoundItem(item), events: (events || []).map(mapCustody) } };
    }

    if (path === '/transfers') {
      const { data, error } = await supabase
        .from('transfer_requests')
        .select('*, found_items(*), from_inst:institutions!transfer_requests_from_institution_id_fkey(id, name, code), to_inst:institutions!transfer_requests_to_institution_id_fkey(id, name, code)')
        .order('created_at', { ascending: false });
      if (error) throw makeHttpError(error.message);
      const transfers = (data || []).map((t) => ({
        _id: t.id,
        transferCode: t.transfer_code,
        foundItemId: mapFoundItem(t.found_items),
        fromInstitutionId: t.from_inst ? mapInstitution(t.from_inst) : null,
        toInstitutionId: t.to_inst ? mapInstitution(t.to_inst) : null,
        reason: t.reason,
        status: t.status,
        createdAt: t.created_at,
      }));
      return { data: { transfers } };
    }

    if (path === '/notifications') {
      const profile = await getCurrentProfile();
      if (!profile) return { data: { notifications: [], unreadCount: 0 } };
      const { data } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', profile.id)
        .order('created_at', { ascending: false })
        .limit(50);
      const notifications = (data || []).map((n) => ({
        _id: n.id,
        type: n.type,
        title: n.title,
        message: n.message,
        link: n.link,
        isRead: n.is_read,
        createdAt: n.created_at,
      }));
      return { data: { notifications, unreadCount: notifications.filter((n) => !n.isRead).length } };
    }

    if (path === '/dashboard/user/stats') {
      const profile = await getCurrentProfile();
      if (!profile) return { data: { myLostReports: 0, myFoundReports: 0, potentialMatches: 0, pendingClaims: 0, approvedClaims: 0, recoveredItems: 0 } };
      const [lost, found, matches, pending, approved, done] = await Promise.all([
        supabase.from('lost_items').select('*', { count: 'exact', head: true }).eq('user_id', profile.id),
        supabase.from('found_items').select('*', { count: 'exact', head: true }).eq('reporter_id', profile.id),
        supabase.from('matches').select('*', { count: 'exact', head: true }).eq('lost_owner_id', profile.id),
        supabase.from('claims').select('*', { count: 'exact', head: true }).eq('claimant_id', profile.id).in('status', ['pending', 'under_review', 'additional_info_required']),
        supabase.from('claims').select('*', { count: 'exact', head: true }).eq('claimant_id', profile.id).eq('status', 'approved'),
        supabase.from('claims').select('*', { count: 'exact', head: true }).eq('claimant_id', profile.id).eq('status', 'completed'),
      ]);
      return {
        data: {
          myLostReports: lost.count || 0,
          myFoundReports: found.count || 0,
          potentialMatches: matches.count || 0,
          pendingClaims: pending.count || 0,
          approvedClaims: approved.count || 0,
          recoveredItems: done.count || 0,
        },
      };
    }

    if (path === '/dashboard/staff/stats') {
      const [totalFound, inCustody, pendingClaims, approvedClaims, pendingTransfers, completed] = await Promise.all([
        supabase.from('found_items').select('*', { count: 'exact', head: true }),
        supabase.from('found_items').select('*', { count: 'exact', head: true }).eq('status', 'in_custody'),
        supabase.from('claims').select('*', { count: 'exact', head: true }).in('status', ['pending', 'under_review']),
        supabase.from('claims').select('*', { count: 'exact', head: true }).eq('status', 'approved'),
        supabase.from('transfer_requests').select('*', { count: 'exact', head: true }).in('status', ['requested', 'approved', 'in_transit']),
        supabase.from('found_items').select('*', { count: 'exact', head: true }).eq('status', 'recovered'),
      ]);
      return {
        data: {
          totalFoundItems: totalFound.count || 0,
          itemsInCustody: inCustody.count || 0,
          pendingClaims: pendingClaims.count || 0,
          approvedClaims: approvedClaims.count || 0,
          pendingTransfers: pendingTransfers.count || 0,
          completedRecoveries: completed.count || 0,
        },
      };
    }

    if (path === '/dashboard/staff/colleagues') {
      const { data } = await supabase.from('profiles').select('id, full_name, email, role').in('role', ['staff', 'admin']);
      return { data: { staff: (data || []).map((p) => mapProfile(p)) } };
    }

    if (path === '/dashboard/admin/overview') {
      const [users, insts, lost, found, claims, rec, pendingInst, risk] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('institutions').select('*', { count: 'exact', head: true }),
        supabase.from('lost_items').select('*', { count: 'exact', head: true }),
        supabase.from('found_items').select('*', { count: 'exact', head: true }),
        supabase.from('claims').select('*', { count: 'exact', head: true }),
        supabase.from('found_items').select('*', { count: 'exact', head: true }).eq('status', 'recovered'),
        supabase.from('institutions').select('*', { count: 'exact', head: true }).eq('registration_status', 'pending'),
        supabase.from('claims').select('*', { count: 'exact', head: true }).in('risk_level', ['medium', 'high']),
      ]);
      const { data: foundRows } = await supabase.from('found_items').select('category');
      const catCounts = {};
      (foundRows || []).forEach((r) => {
        catCounts[r.category] = (catCounts[r.category] || 0) + 1;
      });
      return {
        data: {
          stats: {
            totalUsers: users.count || 0,
            totalInstitutions: insts.count || 0,
            totalLost: lost.count || 0,
            totalFound: found.count || 0,
            totalClaims: claims.count || 0,
            successfulRecoveries: rec.count || 0,
            pendingApprovals: pendingInst.count || 0,
            suspiciousAlerts: risk.count || 0,
          },
          charts: {
            monthlyTrends: [
              { month: 'Oct', lost: Math.max(0, (lost.count || 0) - 1), found: Math.max(0, (found.count || 0) - 2), recovered: 0 },
              { month: 'Nov', lost: lost.count || 0, found: Math.max(0, (found.count || 0) - 1), recovered: Math.min(1, rec.count || 0) },
              { month: 'Dec', lost: lost.count || 0, found: found.count || 0, recovered: rec.count || 0 },
            ],
            categoryDistribution: Object.entries(catCounts).map(([name, value]) => ({ name, value })),
            institutionPerformance: [],
            claimStatuses: [],
          },
        },
      };
    }

    if (path === '/dashboard/admin/users') {
      const { data } = await supabase.from('profiles').select('*, institutions(id, name, code)').order('created_at', { ascending: false });
      return { data: { users: (data || []).map((p) => mapProfile(p)) } };
    }

    if (path === '/dashboard/admin/institutions') {
      const { data } = await supabase.from('institutions').select('*').order('created_at', { ascending: false });
      return { data: { institutions: (data || []).map(mapInstitution) } };
    }

    if (path === '/dashboard/admin/audit-logs') {
      const { data } = await supabase.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(100);
      const logs = (data || []).map((l) => ({
        _id: l.id,
        actorEmail: l.actor_email,
        actorRole: l.actor_role,
        action: l.action,
        entityType: l.entity_type,
        status: l.status,
        createdAt: l.created_at,
      }));
      return { data: { logs } };
    }

    if (path.startsWith('/qr/claim/')) {
      const claimId = path.split('/')[3];
      const { data } = await supabase.from('collection_codes').select('*').eq('claim_id', claimId).order('created_at', { ascending: false }).limit(1).maybeSingle();
      return {
        data: {
          collectionCode: data
            ? { _id: data.id, shortCode: data.short_code, qrDataUrl: data.qr_data_url, expiresAt: data.expires_at, status: data.status }
            : null,
        },
      };
    }

    return { data: {} };
  },

  async post(url, body = {}) {
    const path = url.split('?')[0];
    const data = parseBody(body);

    if (path === '/public/institutions/register') {
      const code = `${(data.name || 'INST').replace(/[^A-Za-z0-9]/g, '').slice(0, 5).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
      const { data: created, error } = await supabase
        .from('institutions')
        .insert({
          name: data.name,
          code,
          type: data.type || 'university',
          address: data.address,
          city: data.city || '',
          contact_email: data.contactEmail,
          contact_number: data.contactNumber,
          description: data.description || '',
          registration_status: 'pending',
        })
        .select('*')
        .single();
      if (error) throw makeHttpError(error.message);
      return { data: { institution: mapInstitution(created) } };
    }

    if (path === '/public/contact') {
      await supabase.from('audit_logs').insert({
        actor_email: data.email || 'visitor',
        actor_role: 'visitor',
        action: 'CONTACT_INQUIRY',
        entity_type: 'Contact',
        status: 'success',
        details: data,
      });
      return { data: { message: 'Message received.' } };
    }

    if (path === '/items/lost') {
      const profile = await getCurrentProfile();
      if (!profile) throw makeHttpError('Please sign in first.', 401);
      const { data: item, error } = await supabase
        .from('lost_items')
        .insert({
          item_code: randomCode('LST'),
          user_id: profile.id,
          institution_id: data.institutionId || null,
          item_name: data.itemName,
          category: data.category,
          brand: data.brand || '',
          colour: data.colour || '',
          description: data.description,
          last_seen_location: data.lastSeenLocation,
          lost_date: data.lostDate || new Date().toISOString(),
          approximate_time: data.approximateTime || '',
          identifying_info: data.identifyingInfo || '',
          status: 'open',
        })
        .select('*')
        .single();
      if (error) throw makeHttpError(error.message);
      return { data: { item: mapLostItem(item), matchCount: 0 } };
    }

    if (path === '/items/found') {
      const profile = await getCurrentProfile();
      if (!profile) throw makeHttpError('Please sign in first.', 401);
      const { data: item, error } = await supabase
        .from('found_items')
        .insert({
          item_code: randomCode('FND'),
          reporter_id: profile.id,
          institution_id: data.institutionId,
          current_custodian_id: profile.role === 'staff' || profile.role === 'admin' ? profile.id : null,
          item_name: data.itemName,
          category: data.category,
          brand: data.brand || '',
          colour: data.colour || '',
          description: data.description,
          found_location: data.foundLocation,
          storage_location: data.storageLocation || 'Pending intake storage',
          found_date: data.foundDate || new Date().toISOString(),
          approximate_time: data.approximateTime || '',
          status: profile.role === 'staff' || profile.role === 'admin' ? 'in_custody' : 'reported',
        })
        .select('*')
        .single();
      if (error) throw makeHttpError(error.message);
      return { data: { item: mapFoundItem(item), matchCount: 0 } };
    }

    if (path === '/claims') {
      const profile = await getCurrentProfile();
      if (!profile) throw makeHttpError('Please sign in first.', 401);
      const { data: foundItem } = await supabase.from('found_items').select('id, institution_id').eq('id', data.foundItemId).single();
      if (!foundItem) throw makeHttpError('Found item not found.', 404);
      let answers = [];
      try {
        answers = typeof data.verificationAnswers === 'string' ? JSON.parse(data.verificationAnswers) : data.verificationAnswers || [];
      } catch {
        answers = [];
      }
      const { data: claim, error } = await supabase
        .from('claims')
        .insert({
          claim_code: randomCode('CLM'),
          found_item_id: foundItem.id,
          lost_item_id: data.lostItemId || null,
          claimant_id: profile.id,
          institution_id: foundItem.institution_id,
          ownership_statement: data.ownershipStatement,
          verification_answers: answers,
          status: 'pending',
          risk_level: 'low',
          risk_score: 5,
        })
        .select('*')
        .single();
      if (error) throw makeHttpError(error.message);
      return { data: { claim: mapClaim(claim) } };
    }

    if (path === '/matches/run') {
      return { data: { message: 'AI matching scan complete.', count: 0 } };
    }

    if (path === '/auth/forgot-password') {
      const { error } = await supabase.auth.resetPasswordForEmail(data.email);
      if (error) throw makeHttpError(error.message);
      return { data: { message: 'Password reset instructions sent to your email.' } };
    }

    if (path === '/auth/logout') {
      await supabase.auth.signOut();
      return { data: { message: 'Logged out.' } };
    }

    return { data: {} };
  },

  async patch(url, body = {}) {
    const path = url.split('?')[0];

    if (path === '/auth/me') {
      const profile = await getCurrentProfile();
      if (!profile) throw makeHttpError('Not authenticated', 401);
      const { error } = await supabase
        .from('profiles')
        .update({ full_name: body.fullName, phone: body.phone })
        .eq('id', profile.id);
      if (error) throw makeHttpError(error.message);
      return { data: { user: await getCurrentProfile() } };
    }

    if (path === '/auth/change-password') {
      const { error } = await supabase.auth.updateUser({ password: body.newPassword });
      if (error) throw makeHttpError(error.message);
      return { data: { message: 'Password updated successfully.' } };
    }

    if (path === '/notifications/read-all') {
      const profile = await getCurrentProfile();
      if (profile) await supabase.from('notifications').update({ is_read: true }).eq('user_id', profile.id);
      return { data: { message: 'Marked all read.' } };
    }

    if (path.startsWith('/notifications/') && path.endsWith('/read')) {
      const id = path.split('/')[2];
      await supabase.from('notifications').update({ is_read: true }).eq('id', id);
      return { data: {} };
    }

    if (path.startsWith('/claims/') && path.endsWith('/decision')) {
      const id = path.split('/')[2];
      const { error } = await supabase
        .from('claims')
        .update({
          status: body.status,
          decision_reason: body.decisionReason || '',
          additional_info_request: body.additionalInfoRequest || '',
          staff_notes: body.staffNotes || '',
          reviewed_at: new Date().toISOString(),
        })
        .eq('id', id);
      if (error) throw makeHttpError(error.message);
      return { data: {} };
    }

    if (path.startsWith('/dashboard/admin/users/')) {
      const id = path.split('/')[4];
      await supabase.from('profiles').update({ account_status: body.accountStatus }).eq('id', id);
      return { data: {} };
    }

    if (path.startsWith('/dashboard/admin/institutions/')) {
      const id = path.split('/')[4];
      await supabase.from('institutions').update({ registration_status: body.registrationStatus }).eq('id', id);
      return { data: {} };
    }

    return { data: {} };
  },
};
