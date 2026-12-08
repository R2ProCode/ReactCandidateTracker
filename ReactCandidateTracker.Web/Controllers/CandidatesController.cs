using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ReactCandidateTracker.Data;

namespace ReactCandidateTracker.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CandidatesController : ControllerBase
    {
        private readonly string _connectionString;

        public CandidatesController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }

        [HttpPost("add")]
        public void AddCandidate(Candidate candidate)
        {
            var repo = new CandidateRepository(_connectionString);
            repo.AddCandidate(candidate);
        }

        [HttpPost("updateStatus")]
        public void UpdateCandidateStatus(Candidate candidate)
        {
            var repo = new CandidateRepository(_connectionString);
            repo.UpdateCandidate(candidate);
        }

        [HttpGet("getcounts")]
        public CandidatesStatusCounts GetStatusCounts()
        {
            var repo = new CandidateRepository(_connectionString);
            return new CandidatesStatusCounts
            {
                PendingCount = repo.GetPendingCounts(),
                ConfirmedCount = repo.GetConfirmedCounts(),
                RefusedCount = repo.GetRefusedCounts()
            };
        }

        [HttpGet("pending")]
        public List<Candidate> GetPendingCandidates()
        {
            var repo = new CandidateRepository(_connectionString);
            return repo.GetPendingCandidates();
        }

        [HttpGet("confirmed")]
        public List<Candidate> GetConfirmedCandidates()
        {
            var repo = new CandidateRepository(_connectionString);
            return repo.GetConfirmedCandidates();
        }

        [HttpGet("refused")]
        public List<Candidate> GetRefusedCandidates()
        {
            var repo = new CandidateRepository(_connectionString);
            return repo.GetRefusedCandidates();
        }

        [HttpGet("get")]
        public Candidate GetCandidate(int id)
        {
            var repo = new CandidateRepository(_connectionString);
            return repo.GetCandidate(id);
        }
    }
}