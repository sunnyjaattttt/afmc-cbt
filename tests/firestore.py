import base64,json,time,http.client
def enc(x):
    return base64.urlsafe_b64encode(json.dumps(x).encode()).decode().rstrip('=')
root='projects/demo-neet/databases/(default)/documents'
def test(user,path,status,fields=None):
    now=int(time.time())
    claims=dict(sub=user,user_id=user,email='sunnyjaattttt@gmail.com' if user=='admin' else user+'@example.org',email_verified=user!='pending',admin=user=='admin',iat=now,exp=now+3600,aud='demo-neet',iss='https://securetoken.google.com/demo-neet')
    headers={'Content-Type':'application/json'}
    if user:
        headers['Authorization']='Bearer '+enc({'alg':'none'})+'.'+enc(claims)+'.'
    body=None
    if fields is not None:
        write={'update':{'name':root+'/'+path,'fields':fields}}
        body=json.dumps({'writes':[write]})
    conn=http.client.HTTPConnection('127.0.0.1',8787,timeout=20)
    conn.request('POST' if body else 'GET','/v1/'+root+(':commit' if body else '/'+path),body,headers)
    r=conn.getresponse()
    data=r.read()
    print(user,path,r.status)
    assert r.status==status,data
    conn.close()
a='allowed/student@example.org'
c='content/test'
q='requests/student@example.org'
yes={'on':{'booleanValue':True}}
test('admin',c,200,{})
for u in ['','student','pending']: test(u,c,403)
test('student',a,403,yes)
test('admin',a,403,{})
test('admin',a,403,{'on':{'stringValue':'true'}})
test('admin',a,200,yes)
test('student',c,200)
test('student',c,403,{})
test('student',c+'/questions/1',404)
test('student',a,200)
test('other',a,403)
test('student','allowed',403)
req={'at':{'integerValue':str(int(time.time()*1000))},'email':{'stringValue':'student@example.org'}}
test('student',q,403,{**req,**yes})
test('student',q,200,req)
test('student',q,200,req)
test('admin',a,200,{'on':{'booleanValue':False}})
test('student',c,403)

for date,status in [('2020-01-01',403),('2099-09-08',200),('oops',403)]:
    test('admin',a,200,{**yes,'until':{'stringValue':date}})
    test('student',c,status)
test('other',q,403,req)
test('student',q,403,{**req,'at':{'integerValue':'0'}})
