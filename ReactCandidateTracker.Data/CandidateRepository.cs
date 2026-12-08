using System;
using System.Collections.Generic;
using System.Text;

namespace ReactCandidateTracker.Data
{
    public class CandidateRepository
    {
        private readonly string _connectionString;

        public CandidateRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public void AddCandidate(Candidate candidate)
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            context.Candidates.Add(candidate);
            context.SaveChanges();
        }

        public void UpdateCandidate(Candidate candidate)
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            context.Candidates.Update(candidate);
            context.SaveChanges();
        }

        public int GetPendingCounts()
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            return context.Candidates.Count(c => c.Status == Status.Pending);
        }

        public int GetConfirmedCounts()
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            return context.Candidates.Count(c => c.Status == Status.Confirmed);
        }

        public int GetRefusedCounts()
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            return context.Candidates.Count(c => c.Status == Status.Refused);
        }
        //have one func that takes in status and return candidates
        public List<Candidate> GetPendingCandidates()
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            return context.Candidates.Where(c => c.Status == Status.Pending).ToList();
        }

        public List<Candidate> GetConfirmedCandidates()
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            return context.Candidates.Where(c => c.Status == Status.Confirmed).ToList();
        }

        public List<Candidate> GetRefusedCandidates()
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            return context.Candidates.Where(c => c.Status == Status.Refused).ToList();
        }

        public Candidate GetCandidate(int id)
        {
            using var context = new CandidateTrackerDataContext(_connectionString);
            return context.Candidates.FirstOrDefault(c => c.Id == id);
        }
    }
}
