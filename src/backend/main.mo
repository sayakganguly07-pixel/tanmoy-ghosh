import List "mo:core/List";
import ComplaintTypes "types/complaints";
import EventTypes "types/events";
import Common "types/common";
import Time "mo:core/Time";

actor {
  var nextComplaintId : Common.SubmissionId = 0;
  var nextParticipationId : Common.SubmissionId = 0;

  let complaints = List.empty<ComplaintTypes.Complaint>();
  let participations = List.empty<EventTypes.EventParticipation>();

  public func submitComplaint(
    name : Text,
    contact : Text,
    subject : Text,
    description : Text,
  ) : async Common.SubmissionId {
    let id = nextComplaintId;
    nextComplaintId += 1;
    let complaint : ComplaintTypes.Complaint = {
      id;
      name;
      contact;
      subject;
      description;
      timestamp = Time.now();
    };
    complaints.add(complaint);
    id
  };

  public query func listComplaints() : async [ComplaintTypes.Complaint] {
    complaints.toArray()
  };

  public func submitCulturalParticipation(
    name : Text,
    contact : Text,
    eventName : Text,
  ) : async Common.SubmissionId {
    let id = nextParticipationId;
    nextParticipationId += 1;
    let participation : EventTypes.EventParticipation = {
      id;
      name;
      contact;
      eventName;
      kind = #cultural;
      timestamp = Time.now();
    };
    participations.add(participation);
    id
  };

  public func submitSportsParticipation(
    name : Text,
    contact : Text,
    eventName : Text,
  ) : async Common.SubmissionId {
    let id = nextParticipationId;
    nextParticipationId += 1;
    let participation : EventTypes.EventParticipation = {
      id;
      name;
      contact;
      eventName;
      kind = #sports;
      timestamp = Time.now();
    };
    participations.add(participation);
    id
  };

  public query func listCulturalParticipations() : async [EventTypes.EventParticipation] {
    participations.filter(func(p : EventTypes.EventParticipation) : Bool { p.kind == #cultural }).toArray()
  };

  public query func listSportsParticipations() : async [EventTypes.EventParticipation] {
    participations.filter(func(p : EventTypes.EventParticipation) : Bool { p.kind == #sports }).toArray()
  };

  public query func listAllParticipations() : async [EventTypes.EventParticipation] {
    participations.toArray()
  };
};
