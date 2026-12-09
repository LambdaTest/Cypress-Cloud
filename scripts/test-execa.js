import execa from 'execa'

execa('echo Hello', {
  shell: true,
}).then(console.log)
