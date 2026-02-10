import Map "mo:core/Map";
import Set "mo:core/Set";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  /// Type definitions
  type ServiceType = {
    #cleaning;
    #laundry;
    #ironing;
    #deepClean;
    #windowCleaning;
    #other : Text;
  };

  type Availability = {
    days : [Nat]; // 0 = Sunday, 1 = Monday, etc.
    startTime : Nat; // 0–1440, 30min intervals
    endTime : Nat;
  };

  type DiaristaProfile = {
    id : Principal;
    name : Text;
    bio : Text;
    photoUrl : Text;
    city : Text;
    servicesOffered : [ServiceType];
    priceRange : (Nat, Nat); // (min, max) in KZ
    availability : [Availability];
  };

  public type UserProfile = {
    name : Text;
    phone : Text;
    city : Text;
    role : { #Client; #Diarista };
  };

  // State
  let diaristas = Map.empty<Principal, DiaristaProfile>();
  let blockedUsers = Map.empty<Principal, Set.Set<Principal>>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management (Required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Diarista Profile Management
  public shared ({ caller }) func registerDiarista(profile : DiaristaProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can register as diaristas");
    };
    if (profile.id != caller) {
      Runtime.trap("Id can only be saved for own principal");
    };
    diaristas.add(caller, profile);
  };

  public query ({ caller }) func getDiaristaById(id : Principal) : async ?DiaristaProfile {
    // Public access - anyone can view diarista profiles
    diaristas.get(id);
  };

  public query ({ caller }) func getDiaristasByService(service : ServiceType) : async [DiaristaProfile] {
    // Public access - anyone can browse diaristas
    diaristas.values().toArray().filter(
      func(d) {
        serviceMatches(d.servicesOffered, service);
      }
    );
  };

  public query ({ caller }) func getAllDiaristas() : async [DiaristaProfile] {
    // Public access - anyone can browse diaristas
    diaristas.values().toArray();
  };

  // Block Management
  public shared ({ caller }) func toggleBlockStatus(other : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can block others");
    };
    if (caller == other) {
      Runtime.trap("Cannot block yourself");
    };
    let currentBlocks = switch (blockedUsers.get(caller)) {
      case (null) {
        let newSet = Set.empty<Principal>();
        blockedUsers.add(caller, newSet);
        newSet;
      };
      case (?set) { set };
    };
    if (currentBlocks.contains(other)) {
      currentBlocks.remove(other);
    } else {
      currentBlocks.add(other);
    };
  };

  public query ({ caller }) func isUserBlocked(by : Principal, check : Principal) : async Bool {
    // Public query - needed for internal authorization checks
    let currentBlocks = switch (blockedUsers.get(by)) {
      case (null) { return false };
      case (?blocks) { blocks };
    };
    currentBlocks.contains(check);
  };

  // Admin Functions
  public shared ({ caller }) func adminGetAllUserProfiles() : async [(Principal, UserProfile)] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all user profiles");
    };
    userProfiles.entries().toArray();
  };

  public shared ({ caller }) func adminGetAllDiaristas() : async [(Principal, DiaristaProfile)] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all diarista data");
    };
    diaristas.entries().toArray();
  };

  public shared ({ caller }) func adminDeleteDiarista(id : Principal) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete diarista profiles");
    };
    diaristas.remove(id);
  };

  public shared ({ caller }) func adminDeleteUserProfile(id : Principal) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete user profiles");
    };
    userProfiles.remove(id);
  };

  // Helper Functions
  func serviceMatches(services : [ServiceType], desired : ServiceType) : Bool {
    var matches = false;
    for (service in services.values()) {
      if (matches) { return true };
      switch (desired, service) {
        case (#cleaning, #cleaning) { matches := true };
        case (#laundry, #laundry) { matches := true };
        case (#ironing, #ironing) { matches := true };
        case (#deepClean, #deepClean) { matches := true };
        case (#windowCleaning, #windowCleaning) { matches := true };
        case (#other(d), #other(s)) { matches := Text.equal(d, s) };
        case (_, _) {};
      };
    };
    matches;
  };
};
