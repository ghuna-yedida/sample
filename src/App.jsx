import ThreatCard from './components/ThreatCard'

const threats = [
  { title: 'Phishing Attempts', count: 27, severity: 'High' },
  { title: 'Blocked IPs', count: 103, severity: 'Medium' },
  { title: 'Malware Detection', count: 8, severity: 'Critical' },
  { title: 'Unauthorized Access', count: 4, severity: 'High' },
]

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>CyberSecure SOC Dashboard</h1>
        <p>Real-time cyber threat monitoring interface</p>
      </header>

      <section className="grid">
        {threats.map((threat, index) => (
          <ThreatCard key={index} {...threat} />
        ))}
      </section>

      <section className="logs">
        <h2>Recent Security Logs</h2>
        <ul>
          <li>[ALERT] Suspicious login attempt from 192.168.1.44</li>
          <li>[INFO] Firewall rules updated successfully</li>
          <li>[WARNING] High outbound traffic detected</li>
          <li>[CRITICAL] Malware signature matched in endpoint scan</li>
        </ul>
      </section>
    </div>
  )
}